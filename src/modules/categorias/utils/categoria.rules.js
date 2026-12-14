/**
 * @typedef {Object} Categoria
 * @property {number} id
 * @property {string} nombre
 * @property {string} descripcion
 * @property {number} cantidadProductos
 */

export function validarCategoria(datos) {
  const errores = {}
  if (!datos.nombre?.trim()) errores.nombre = 'Ingresá el nombre.'
  else if (datos.nombre.trim().length > 60) errores.nombre = 'Máximo 60 caracteres.'
  if (datos.descripcion?.length > 200) errores.descripcion = 'Máximo 200 caracteres.'
  return errores
}

export function normalizarCategoria(datos) {
  return { nombre: datos.nombre.trim(), descripcion: datos.descripcion?.trim() || null }
}
