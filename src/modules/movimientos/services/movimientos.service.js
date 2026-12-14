import { apiClient, DEVOLVER_FILA } from '@/lib/axios.js'
import { PermissionError, ValidationError } from '@/lib/errors.js'
import { TIPOS_MOVIMIENTO, puedeRegistrarMovimiento, validarMovimiento } from '../utils/movimiento.rules.js'
import { movimientoFromApi, movimientoToApi } from '../utils/movimiento.mapper.js'

const SELECT = '*,producto:productos(nombre,codigo,unidad),usuario:perfiles(nombre,email)'

/** Ventas, compras y ajustes. El stock lo mueve un trigger de la base al insertar. */
export const movimientosService = {
  async listar({ productoId, tipo, limite = 200 } = {}) {
    const params = { select: SELECT, order: 'created_at.desc', limit: limite }
    if (productoId) params.producto_id = `eq.${productoId}`
    if (tipo) params.tipo = `eq.${tipo}`
    const { data } = await apiClient.get('/movimientos', { params })
    return data.map(movimientoFromApi)
  },

  async registrar(datos, { usuario, stockActual } = {}) {
    if (!puedeRegistrarMovimiento(usuario, datos.tipo)) {
      throw new PermissionError('Solo el administrador puede registrar compras y ajustes.')
    }
    const errores = validarMovimiento(datos, { stockActual })
    if (Object.keys(errores).length) throw new ValidationError(errores)

    const esAjuste = datos.tipo === TIPOS_MOVIMIENTO.AJUSTE
    const { data } = await apiClient.post(
      '/movimientos',
      movimientoToApi({
        productoId: datos.productoId,
        tipo: datos.tipo,
        motivo: esAjuste ? datos.motivo : null,
        cantidad: datos.cantidad,
        precioUnitario: esAjuste ? null : (datos.precioUnitario ?? null),
        nota: datos.nota?.trim() || null,
      }),
      { params: { select: SELECT }, headers: DEVOLVER_FILA },
    )
    return movimientoFromApi(data[0])
  },
}
