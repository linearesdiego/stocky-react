import { useCallback } from 'react'
import { useAsync } from '@/hooks/useAsync.js'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { usuariosService } from '../services/usuarios.service.js'

export function useUsuarios() {
  const { usuario } = useAuth()
  const { data, error, cargando, actualizando, recargar } = useAsync(
    () => usuariosService.listar({ usuario }),
    [usuario],
  )
  const cambiarRol = useCallback((id, rol) => usuariosService.cambiarRol(id, rol, { usuario }), [usuario])
  const cambiarEstado = useCallback(
    (id, habilitado) => usuariosService.cambiarEstado(id, habilitado, { usuario }),
    [usuario],
  )
  const crear = useCallback((datos) => usuariosService.crear(datos, { usuario }), [usuario])
  return { usuarios: data ?? [], error, cargando, actualizando, recargar, cambiarRol, cambiarEstado, crear }
}
