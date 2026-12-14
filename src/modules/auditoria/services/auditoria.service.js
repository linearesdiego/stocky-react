import { apiClient } from '@/lib/axios.js'
import { PermissionError } from '@/lib/errors.js'
import { esAdmin } from '@/modules/auth/utils/usuario.rules.js'
import { auditoriaFromApi } from '../utils/auditoria.mapper.js'

/** Quién creó, editó o borró productos (tabla auditoria_productos, solo lectura). */
export const auditoriaService = {
  async listar({ usuario, accion, limite = 200 }) {
    if (!esAdmin(usuario)) throw new PermissionError()
    const params = { select: '*,usuario:perfiles(nombre,email)', order: 'created_at.desc', limit: limite }
    if (accion) params.accion = `eq.${accion}`
    const { data } = await apiClient.get('/auditoria_productos', { params })
    return data.map(auditoriaFromApi)
  },
}
