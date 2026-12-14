export function auditoriaFromApi(fila) {
  return {
    id: fila.id,
    productoId: fila.producto_id,
    productoNombre: fila.producto_nombre,
    accion: fila.accion,
    cambios: fila.cambios ?? {},
    usuario: fila.usuario ? { nombre: fila.usuario.nombre, email: fila.usuario.email } : null,
    createdAt: fila.created_at,
  }
}
