export function usuarioFromApi(fila) {
  return {
    id: fila.id,
    email: fila.email,
    nombre: fila.nombre ?? '',
    rol: fila.rol,
    createdAt: fila.created_at,
  }
}
