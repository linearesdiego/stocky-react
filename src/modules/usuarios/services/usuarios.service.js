import { createClient } from '@supabase/supabase-js'
import { apiClient } from '@/lib/axios.js'
import { env } from '@/lib/env.js'
import { AppError, PermissionError, ValidationError } from '@/lib/errors.js'
import { esAdmin, esRolValido } from '@/modules/auth/utils/usuario.rules.js'
import { usuarioFromApi } from '../utils/usuario.mapper.js'
import { validarNuevoUsuario } from '../utils/nuevoUsuario.rules.js'

/**
 * Cliente de Supabase aparte para dar de alta cuentas: no guarda la sesión,
 * así crear un usuario no reemplaza la sesión del admin que lo está creando.
 */
function clienteAltas() {
  return createClient(env.supabaseUrl, env.supabaseKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
      storageKey: 'stocky-altas',
    },
  })
}

/** Perfiles de usuario (tabla perfiles) y cambio de rol. */
export const usuariosService = {
  async obtenerPorId(id) {
    const { data } = await apiClient.get('/perfiles', { params: { id: `eq.${id}`, select: '*', limit: 1 } })
    return data.length ? usuarioFromApi(data[0]) : null
  },

  async listar({ usuario }) {
    if (!esAdmin(usuario)) throw new PermissionError()
    const { data } = await apiClient.get('/perfiles', { params: { select: '*', order: 'created_at.asc' } })
    return data.map(usuarioFromApi)
  },

  /**
   * Crea la cuenta con signUp. El trigger de la base le arma el perfil (rol empleado)
   * con el nombre de los metadatos; si se eligió admin, después se le cambia el rol.
   * @returns {Promise<{ requiereConfirmacion: boolean }>}
   */
  async crear(datos, { usuario }) {
    if (!esAdmin(usuario)) throw new PermissionError('Solo el administrador puede crear usuarios.')
    const errores = validarNuevoUsuario(datos)
    if (Object.keys(errores).length) throw new ValidationError(errores)

    const email = datos.email.trim().toLowerCase()
    const { data, error } = await clienteAltas().auth.signUp({
      email,
      password: datos.password,
      options: { data: { nombre: datos.nombre.trim() } },
    })

    if (error) {
      if (/registered|exists/i.test(error.message)) {
        throw new ValidationError({ email: 'Ya hay una cuenta con ese email.' })
      }
      if (/signups? not allowed|disabled/i.test(error.message)) {
        throw new AppError(
          'Supabase tiene desactivado el registro de cuentas. Activalo en Authentication > Sign In / Providers > "Allow new users to sign up".',
        )
      }
      if (/password/i.test(error.message)) throw new ValidationError({ password: error.message })
      throw new AppError(error.message, { cause: error })
    }
    // con "Confirm email" activado, si el email ya existía Supabase devuelve un usuario sin identidades
    if (!data.user || data.user.identities?.length === 0) {
      throw new ValidationError({ email: 'Ya hay una cuenta con ese email.' })
    }

    if (datos.rol && datos.rol !== 'empleado') {
      await apiClient.post('/rpc/cambiar_rol', { usuario: data.user.id, nuevo_rol: datos.rol })
    }
    return { requiereConfirmacion: !data.session }
  },

  /** Usa la función cambiar_rol de Postgres (07_usuarios.sql), que vuelve a controlar que seas admin. */
  async cambiarRol(usuarioId, nuevoRol, { usuario }) {
    if (!esAdmin(usuario)) throw new PermissionError('Solo el administrador puede cambiar roles.')
    if (!esRolValido(nuevoRol)) throw new AppError('Rol inválido.')
    if (usuarioId === usuario.id) throw new AppError('No podés cambiar tu propio rol.')
    await apiClient.post('/rpc/cambiar_rol', { usuario: usuarioId, nuevo_rol: nuevoRol })
  },
}
