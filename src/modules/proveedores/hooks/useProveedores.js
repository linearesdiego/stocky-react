import { useCallback } from 'react'
import { useAsync } from '@/hooks/useAsync.js'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { proveedoresService } from '../services/proveedores.service.js'

export function useProveedores() {
  const { data, error, cargando, actualizando, recargar } = useAsync(() => proveedoresService.listar(), [])
  return { proveedores: data ?? [], error, cargando, actualizando, recargar }
}

export function useProveedorAcciones() {
  const { usuario } = useAuth()
  const crear = useCallback((datos) => proveedoresService.crear(datos, { usuario }), [usuario])
  const editar = useCallback((id, datos) => proveedoresService.editar(id, datos, { usuario }), [usuario])
  const eliminar = useCallback((id) => proveedoresService.eliminar(id, { usuario }), [usuario])
  return { crear, editar, eliminar }
}
