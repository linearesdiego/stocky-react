import { useCallback } from 'react'
import { useAsync } from '@/hooks/useAsync.js'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { categoriasService } from '../services/categorias.service.js'

export function useCategorias() {
  const { data, error, cargando, actualizando, recargar } = useAsync(() => categoriasService.listar(), [])
  return { categorias: data ?? [], error, cargando, actualizando, recargar }
}

export function useCategoriaAcciones() {
  const { usuario } = useAuth()
  const crear = useCallback((datos) => categoriasService.crear(datos, { usuario }), [usuario])
  const editar = useCallback((id, datos) => categoriasService.editar(id, datos, { usuario }), [usuario])
  const eliminar = useCallback((id) => categoriasService.eliminar(id, { usuario }), [usuario])
  return { crear, editar, eliminar }
}
