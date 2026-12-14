import { useCallback, useDeferredValue, useMemo } from 'react'
import { useParametrosUrl } from '@/hooks/useParametrosUrl.js'
import { useAsync } from '@/hooks/useAsync.js'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { productosService } from '../services/productos.service.js'

/** Lista de productos con su estado de stock. */
export function useProductos() {
  const { data, error, cargando, actualizando, recargar } = useAsync(() => productosService.listar(), [])
  return { productos: data ?? [], error, cargando, actualizando, recargar }
}

/** Alta, edición y baja con el usuario logueado ya puesto. */
export function useProductoAcciones() {
  const { usuario } = useAuth()
  const crear = useCallback((datos) => productosService.crear(datos, { usuario }), [usuario])
  const editar = useCallback((id, datos) => productosService.editar(id, datos, { usuario }), [usuario])
  const eliminar = useCallback((id) => productosService.eliminar(id, { usuario }), [usuario])
  return { crear, editar, eliminar }
}

/**
 * Búsqueda por nombre/código y filtro por estado, sin trabar el tipeo.
 * Viven en la URL (?q=...&estado=...&pagina=...), así se pueden compartir y recargar.
 */
export function useFiltroProductos(productos) {
  const { leer, cambiar, pagina } = useParametrosUrl()
  const busqueda = leer('q')
  const estado = leer('estado', 'todos')
  const setBusqueda = useCallback((q) => cambiar({ q }), [cambiar])
  const setEstado = useCallback((e) => cambiar({ estado: e === 'todos' ? null : e }), [cambiar])
  const setPagina = useCallback((n) => cambiar({ pagina: n }), [cambiar])
  const busquedaDiferida = useDeferredValue(busqueda)

  const filtrados = useMemo(() => {
    const texto = busquedaDiferida.trim().toLowerCase()
    return productos.filter((p) => {
      if (estado !== 'todos' && p.estado !== estado) return false
      if (!texto) return true
      return [p.nombre, p.codigo, p.categoria, p.proveedor]
        .filter(Boolean)
        .some((campo) => campo.toLowerCase().includes(texto))
    })
  }, [productos, busquedaDiferida, estado])

  return { busqueda, setBusqueda, estado, setEstado, filtrados, pagina, setPagina }
}
