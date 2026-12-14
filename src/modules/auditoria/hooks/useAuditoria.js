import { useAsync } from '@/hooks/useAsync.js'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { auditoriaService } from '../services/auditoria.service.js'

export function useAuditoria({ accion } = {}) {
  const { usuario } = useAuth()
  const { data, error, cargando, actualizando, recargar } = useAsync(
    () => auditoriaService.listar({ usuario, accion }),
    [usuario, accion],
  )
  return { registros: data ?? [], error, cargando, actualizando, recargar }
}
