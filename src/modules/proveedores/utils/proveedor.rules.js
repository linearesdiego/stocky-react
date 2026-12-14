/**
 * @typedef {Object} Proveedor
 * @property {number} id
 * @property {string} nombre
 * @property {string} cuit
 * @property {string} telefono
 * @property {string} email
 * @property {string} direccion
 * @property {number} cantidadProductos
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Acepta 20123456789 o 20-12345678-9 y lo deja con guiones. */
export function formatearCuit(cuit) {
  const digitos = String(cuit ?? '').replace(/\D/g, '')
  if (digitos.length !== 11) return cuit?.trim() ?? ''
  return `${digitos.slice(0, 2)}-${digitos.slice(2, 10)}-${digitos.slice(10)}`
}

export function validarProveedor(datos) {
  const errores = {}
  if (!datos.nombre?.trim()) errores.nombre = 'Ingresá el nombre o razón social.'
  else if (datos.nombre.trim().length > 120) errores.nombre = 'Máximo 120 caracteres.'

  const cuit = datos.cuit?.trim()
  if (cuit && cuit.replace(/\D/g, '').length !== 11) errores.cuit = 'El CUIT tiene 11 números.'

  const email = datos.email?.trim()
  if (email && !EMAIL.test(email)) errores.email = 'El email no es válido.'

  return errores
}

export function normalizarProveedor(datos) {
  const vacioANull = (v) => v?.trim() || null
  return {
    nombre: datos.nombre.trim(),
    cuit: datos.cuit?.trim() ? formatearCuit(datos.cuit) : null,
    telefono: vacioANull(datos.telefono),
    email: vacioANull(datos.email)?.toLowerCase() ?? null,
    direccion: vacioANull(datos.direccion),
  }
}
