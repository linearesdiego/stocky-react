import { supabase } from '@/lib/supabase.js'
import { AppError, ValidationError } from '@/lib/errors.js'
import { usuariosService } from '@/modules/usuarios/services/usuarios.service.js'

const MENSAJE_DESHABILITADO = 'Tu usuario está deshabilitado. Hablá con el administrador.'

/** Login y sesión con Supabase Auth; el rol sale del perfil (tabla perfiles). */
export const authService = {
  async iniciarSesion({ email, password }) {
    const errores = {}
    const emailLimpio = String(email ?? '').trim()
    if (!emailLimpio) errores.email = 'Ingresá tu email.'
    if (!password) errores.password = 'Ingresá tu contraseña.'
    if (Object.keys(errores).length) throw new ValidationError(errores)

    const { data, error } = await supabase.auth.signInWithPassword({ email: emailLimpio, password })
    if (error) {
      if (/banned/i.test(error.message)) throw new AppError(MENSAJE_DESHABILITADO, { code: 'deshabilitado' })
      throw new AppError('El email o la contraseña no coinciden. Revisalos e intentá de nuevo.', {
        code: 'credenciales',
        cause: error,
      })
    }

    const perfil = await usuariosService.obtenerPorId(data.user.id)
    if (!perfil)
      throw new AppError('Tu cuenta no tiene un perfil en Stocky. Pedile al administrador que lo revise.')
    if (!perfil.activo) {
      await supabase.auth.signOut()
      throw new AppError(MENSAJE_DESHABILITADO, { code: 'deshabilitado' })
    }
    return perfil
  },

  async cerrarSesion() {
    await supabase.auth.signOut()
  },

  /** Usuario logueado (con su perfil) o null. */
  async obtenerUsuarioActual() {
    // getSession() lee el storage sin verificar; getUser() lo confirma con el servidor
    const {
      data: { session },
    } = await supabase.auth.getSession()
    if (!session) return null
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser()
    if (error || !user) return null
    const perfil = await usuariosService.obtenerPorId(user.id)
    // si lo deshabilitaron con la sesión abierta, se lo saca
    if (perfil && !perfil.activo) {
      await supabase.auth.signOut()
      return null
    }
    return perfil
  },

  /** Avisa cuando la sesión cambia. Devuelve la función para dejar de escuchar. */
  escucharSesion(callback) {
    const { data } = supabase.auth.onAuthStateChange((evento) => callback(evento))
    return () => data.subscription.unsubscribe()
  },
}
