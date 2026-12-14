export function proveedorFromApi(fila) {
  return {
    id: fila.id,
    nombre: fila.nombre,
    cuit: fila.cuit ?? '',
    telefono: fila.telefono ?? '',
    email: fila.email ?? '',
    direccion: fila.direccion ?? '',
    cantidadProductos: fila.productos?.[0]?.count ?? 0,
  }
}
