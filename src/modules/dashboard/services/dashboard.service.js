import { apiClient } from '@/lib/axios.js'
import { esAdmin } from '@/modules/auth/utils/usuario.rules.js'
import { productoFromApi } from '@/modules/productos/utils/producto.mapper.js'
import { movimientoFromApi } from '@/modules/movimientos/utils/movimiento.mapper.js'
import { calcularEstadisticasStock, calcularReporteVentas } from '../utils/estadisticas.js'

async function traerProductos(select) {
  const { data } = await apiClient.get('/productos', { params: { select, order: 'nombre.asc' } })
  return data.map(productoFromApi)
}

/** Ventas entre rango.desde (incluido) y rango.finExclusivo (sin incluir). */
export async function traerVentas(rango, select) {
  const { data } = await apiClient.get('/movimientos', {
    params: {
      select,
      tipo: 'eq.venta',
      and: `(created_at.gte.${rango.desde.toISOString()},created_at.lt.${rango.finExclusivo.toISOString()})`,
      order: 'created_at.asc',
    },
  })
  return data.map(movimientoFromApi)
}

export const dashboardService = {
  /**
   * Lo que muestra el inicio. El empleado ve solo el stock;
   * el admin además el reporte de ventas del período (el empleado no ve plata).
   */
  async obtener({ usuario, rango }) {
    const productos = await traerProductos(
      'id,codigo,nombre,cantidad,stock_minimo,unidad,precio_costo,precio_venta',
    )
    const stock = calcularEstadisticasStock(productos)
    if (!esAdmin(usuario)) return { ...stock, reporte: null }

    const ventas = await traerVentas(
      rango,
      'producto_id,cantidad,precio_unitario,costo_unitario,created_at,producto:productos(nombre,codigo,unidad)',
    )
    return { ...stock, reporte: calcularReporteVentas({ productos, ventas, rango }) }
  },
}
