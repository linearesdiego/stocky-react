/**
 * Usuario de Stocky: la cuenta de Supabase Auth + su perfil (nombre y rol).
 * @typedef {Object} Usuario
 * @property {string} id
 * @property {string} email
 * @property {string} nombre
 * @property {'admin'|'empleado'} rol
 * @property {boolean} activo   false = cuenta deshabilitada, no puede entrar
 * @property {string} [createdAt]
 */

export const ROLES = Object.freeze({
  ADMIN: 'admin',
  EMPLEADO: 'empleado',
})

export const ROL_LABEL = Object.freeze({
  [ROLES.ADMIN]: 'Administrador',
  [ROLES.EMPLEADO]: 'Empleado',
})

/** @param {Usuario | null | undefined} usuario */
export function esAdmin(usuario) {
  return usuario?.rol === ROLES.ADMIN
}

/** @param {Usuario} usuario */
export function nombreVisible(usuario) {
  return usuario?.nombre?.trim() || usuario?.email || 'Sin nombre'
}

/** @param {string} rol */
export function esRolValido(rol) {
  return Object.values(ROLES).includes(rol)
}
