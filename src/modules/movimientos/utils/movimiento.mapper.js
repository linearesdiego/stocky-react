const numeroONull = (v) => (v == null ? null : Number(v))

export function movimientoFromApi(fila) {
  return {
    id: fila.id,
    productoId: fila.producto_id,
    producto: fila.producto
      ? { nombre: fila.producto.nombre, codigo: fila.producto.codigo, unidad: fila.producto.unidad }
      : null,
    tipo: fila.tipo,
    motivo: fila.motivo ?? null,
    cantidad: fila.cantidad,
    diferencia: fila.diferencia ?? (fila.tipo === 'venta' ? -fila.cantidad : fila.cantidad),
    precioUnitario: numeroONull(fila.precio_unitario),
    costoUnitario: numeroONull(fila.costo_unitario),
    nota: fila.nota ?? null,
    usuario: fila.usuario ? { nombre: fila.usuario.nombre, email: fila.usuario.email } : null,
    createdAt: fila.created_at,
  }
}

export function movimientoToApi(datos) {
  const fila = {
    producto_id: datos.productoId,
    tipo: datos.tipo,
    cantidad: datos.cantidad,
    nota: datos.nota ?? null,
  }
  // "motivo" existe desde 08_ajustes.sql; solo se manda si hace falta
  if (datos.motivo) fila.motivo = datos.motivo
  if (datos.precioUnitario != null) fila.precio_unitario = datos.precioUnitario
  return fila
}
