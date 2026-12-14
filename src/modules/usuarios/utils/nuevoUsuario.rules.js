import { esRolValido } from '@/modules/auth/utils/usuario.rules.js'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const PASSWORD_MINIMO = 6 // el mínimo por defecto de Supabase

export function validarNuevoUsuario(datos) {
  const errores = {}
  if (!datos.nombre?.trim()) errores.nombre = 'Ingresá el nombre.'
  if (!datos.email?.trim()) errores.email = 'Ingresá el email.'
  else if (!EMAIL.test(datos.email.trim())) errores.email = 'El email no es válido.'
  if (!datos.password || datos.password.length < PASSWORD_MINIMO) {
    errores.password = `Mínimo ${PASSWORD_MINIMO} caracteres.`
  }
  if (datos.password !== datos.repetirPassword) errores.repetirPassword = 'Las contraseñas no coinciden.'
  if (!esRolValido(datos.rol)) errores.rol = 'Elegí el rol.'
  return errores
}
