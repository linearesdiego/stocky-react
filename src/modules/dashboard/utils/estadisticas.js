import { claveDia } from './rango.js'

/** Números del stock: los ven el admin y el empleado. */
export function calcularEstadisticasStock(productos) {
  const ordenados = [...productos].sort((a, b) => a.cantidad - b.cantidad)
  return {
    total: productos.length,
    sinStock: productos.filter((p) => p.cantidad === 0).length,
    stockBajo: productos.filter((p) => p.cantidad > 0 && p.cantidad <= p.stockMinimo).length,
    // los que están en el mínimo o debajo, los más urgentes primero, máximo 10
    productosStockBajo: ordenados.filter((p) => p.cantidad <= p.stockMinimo).slice(0, 10),
  }
}

/**
 * Reporte de ventas del período (solo admin): totales, ganancia, ventas por día
 * y ranking de más vendidos, todo en una sola pasada.
 */
export function calcularReporteVentas({ productos, ventas, rango }) {
  let totalVendido = 0
  let ganancia = 0
  const porProducto = new Map()
  const porDia = new Map()

  // todos los días arrancan en 0, así el gráfico muestra también los días sin ventas
  for (let i = 0; i < rango.dias; i++) {
    const dia = new Date(rango.desde)
    dia.setDate(rango.desde.getDate() + i)
    porDia.set(claveDia(dia), 0)
  }

  for (const v of ventas) {
    const precio = v.precioUnitario ?? 0
    const importe = v.cantidad * precio
    totalVendido += importe
    ganancia += v.cantidad * (precio - (v.costoUnitario ?? 0))

    const clave = claveDia(new Date(v.createdAt))
    porDia.set(clave, (porDia.get(clave) ?? 0) + importe)

    const acumulado = porProducto.get(v.productoId) ?? {
      nombre: v.producto?.nombre ?? 'Producto eliminado',
      codigo: v.producto?.codigo ?? '',
      unidad: v.producto?.unidad ?? '',
      unidades: 0,
      total: 0,
    }
    acumulado.unidades += v.cantidad
    acumulado.total += importe
    porProducto.set(v.productoId, acumulado)
  }

  // el más vendido es el que más unidades salió
  const ranking = [...porProducto.values()].sort((a, b) => b.unidades - a.unidades)

  return {
    dias: rango.dias,
    desde: rango.desdeTexto,
    hasta: rango.hastaTexto,
    totalVendido,
    ganancia,
    cantidadVentas: ventas.length,
    valorCosto: productos.reduce((suma, p) => suma + p.cantidad * p.precioCosto, 0),
    valorVenta: productos.reduce((suma, p) => suma + p.cantidad * p.precioVenta, 0),
    masVendido: ranking[0] ?? null,
    topProductos: ranking.slice(0, 5),
    ventasPorDia: [...porDia].map(([dia, total]) => ({ dia, total })),
  }
}
