export function categoriaFromApi(fila) {
  return {
    id: fila.id,
    nombre: fila.nombre,
    descripcion: fila.descripcion ?? '',
    cantidadProductos: fila.productos?.[0]?.count ?? 0,
  }
}
