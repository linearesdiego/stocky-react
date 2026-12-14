import { apiClient, DEVOLVER_FILA } from '@/lib/axios.js'
import { PermissionError, ValidationError } from '@/lib/errors.js'
import { esAdmin } from '@/modules/auth/utils/usuario.rules.js'
import { MOTIVOS_AJUSTE, TIPOS_MOVIMIENTO } from '@/modules/movimientos/utils/movimiento.rules.js'
import { movimientosService } from '@/modules/movimientos/services/movimientos.service.js'
import { calcularEstadoStock, normalizarProducto, validarProducto } from '../utils/producto.rules.js'
import { productoFromApi, productoToApi } from '../utils/producto.mapper.js'

const SELECT = '*,categoria:categorias(id,nombre),proveedor:proveedores(id,nombre)'

function soloAdmin(usuario, accion) {
  if (!esAdmin(usuario)) throw new PermissionError(`Solo el administrador puede ${accion} productos.`)
}

function validar(datos, opciones) {
  const errores = validarProducto(datos, opciones)
  if (Object.keys(errores).length) throw new ValidationError(errores)
}

/** Si el código ya existe, lo marca en el campo del formulario. */
async function conCodigoUnico(peticion) {
  try {
    return await peticion()
  } catch (error) {
    if (error.code === 'duplicado')
      throw new ValidationError({ codigo: 'Ya hay un producto con ese código.' })
    throw error
  }
}

export const productosService = {
  /** Productos con su estado de stock calculado (en stock / stock bajo / sin stock). */
  async listar() {
    const { data } = await apiClient.get('/productos', { params: { select: SELECT, order: 'nombre.asc' } })
    return data.map(productoFromApi).map((p) => ({ ...p, estado: calcularEstadoStock(p) }))
  },

  /**
   * Alta: se crea con stock 0 y, si hay stock inicial, se registra un ajuste "inicial",
   * así toda la cantidad queda trazada en movimientos.
   */
  async crear(datos, { usuario }) {
    soloAdmin(usuario, 'dar de alta')
    validar(datos, { esAlta: true })

    const { data } = await conCodigoUnico(() =>
      apiClient.post(
        '/productos',
        { ...productoToApi(normalizarProducto(datos)), cantidad: 0 },
        { params: { select: SELECT }, headers: DEVOLVER_FILA },
      ),
    )
    const producto = productoFromApi(data[0])

    if (datos.stockInicial > 0) {
      await movimientosService.registrar(
        {
          productoId: producto.id,
          tipo: TIPOS_MOVIMIENTO.AJUSTE,
          motivo: MOTIVOS_AJUSTE.INICIAL,
          cantidad: datos.stockInicial,
          nota: 'Stock con el que se dio de alta el producto',
        },
        { usuario },
      )
      return { ...producto, cantidad: datos.stockInicial }
    }
    return producto
  },

  /** Edita los datos; la cantidad solo cambia con movimientos (lo bloquea un trigger). */
  async editar(id, datos, { usuario }) {
    soloAdmin(usuario, 'editar')
    validar(datos)
    const { data } = await conCodigoUnico(() =>
      apiClient.patch('/productos', productoToApi(normalizarProducto(datos)), {
        params: { id: `eq.${id}`, select: SELECT },
        headers: DEVOLVER_FILA,
      }),
    )
    // con RLS, si no tenés permiso PostgREST no falla: devuelve 0 filas
    if (!data.length)
      throw new PermissionError('No se pudo editar: el producto no existe o no tenés permiso.')
    return productoFromApi(data[0])
  },

  async eliminar(id, { usuario }) {
    soloAdmin(usuario, 'eliminar')
    const { data } = await apiClient.delete('/productos', {
      params: { id: `eq.${id}`, select: 'id' },
      headers: DEVOLVER_FILA,
    })
    if (!data.length)
      throw new PermissionError('No se pudo eliminar: el producto no existe o no tenés permiso.')
  },
}
