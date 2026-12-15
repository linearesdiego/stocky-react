import { apiClient } from '@/lib/axios.js'
import { AppError, PermissionError, ValidationError } from '@/lib/errors.js'
import { esAdmin, esRolValido } from '@/modules/auth/utils/usuario.rules.js'
import { usuarioFromApi } from '../utils/usuario.mapper.js'
import { validarNuevoUsuario } from '../utils/nuevoUsuario.rules.js'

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
   * Crea la cuenta ya confirmada con la función crear_usuario de Postgres
   * (10_alta_directa_usuarios.sql): no se manda ningún email y puede entrar enseguida.
   * @returns {Promise<{ id: string }>}
   */
  async crear(datos, { usuario }) {
    if (!esAdmin(usuario)) throw new PermissionError('Solo el administrador puede crear usuarios.')
    const errores = validarNuevoUsuario(datos)
    if (Object.keys(errores).length) throw new ValidationError(errores)

    try {
      const { data } = await apiClient.post('/rpc/crear_usuario', {
        nuevo_email: datos.email.trim().toLowerCase(),
        nueva_password: datos.password,
        nuevo_nombre: datos.nombre.trim(),
        nuevo_rol: datos.rol,
      })
      return { id: data }
    } catch (e) {
      if (e.code === 'email_repetido') throw new ValidationError({ email: e.message })
      if (e.code === 'password_corta') throw new ValidationError({ password: e.message })
      throw e
    }
  },

  /** Usa la función cambiar_rol de Postgres (07_usuarios.sql), que vuelve a controlar que seas admin. */
  async cambiarRol(usuarioId, nuevoRol, { usuario }) {
    if (!esAdmin(usuario)) throw new PermissionError('Solo el administrador puede cambiar roles.')
    if (!esRolValido(nuevoRol)) throw new AppError('Rol inválido.')
    if (usuarioId === usuario.id) throw new AppError('No podés cambiar tu propio rol.')
    await apiClient.post('/rpc/cambiar_rol', { usuario: usuarioId, nuevo_rol: nuevoRol })
  },

  /** Habilita o deshabilita la cuenta (función cambiar_estado_usuario). Deshabilitado no puede entrar. */
  async cambiarEstado(usuarioId, habilitado, { usuario }) {
    if (!esAdmin(usuario)) throw new PermissionError('Solo el administrador puede habilitar usuarios.')
    if (usuarioId === usuario.id) throw new AppError('No podés deshabilitar tu propia cuenta.')
    await apiClient.post('/rpc/cambiar_estado_usuario', { usuario: usuarioId, habilitado })
  },
}
