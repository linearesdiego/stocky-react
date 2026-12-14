/** Convierte entre la fila de Postgres (snake_case) y la entidad Producto. */
export function productoFromApi(fila) {
  return {
    id: fila.id,
    codigo: fila.codigo,
    nombre: fila.nombre,
    descripcion: fila.descripcion ?? '',
    categoriaId: fila.categoria_id,
    categoria: fila.categoria?.nombre ?? null,
    proveedorId: fila.proveedor_id,
    proveedor: fila.proveedor?.nombre ?? null,
    cantidad: fila.cantidad,
    stockMinimo: fila.stock_minimo,
    unidad: fila.unidad,
    precioCosto: Number(fila.precio_costo),
    precioVenta: Number(fila.precio_venta),
    createdAt: fila.created_at,
    updatedAt: fila.updated_at,
  }
}

export function productoToApi(producto) {
  return {
    codigo: producto.codigo,
    nombre: producto.nombre,
    descripcion: producto.descripcion,
    categoria_id: producto.categoriaId,
    proveedor_id: producto.proveedorId,
    stock_minimo: producto.stockMinimo,
    unidad: producto.unidad,
    precio_costo: producto.precioCosto,
    precio_venta: producto.precioVenta,
  }
}
