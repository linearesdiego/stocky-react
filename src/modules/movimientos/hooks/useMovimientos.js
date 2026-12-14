import { useCallback } from 'react'
import { useAsync } from '@/hooks/useAsync.js'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { movimientosService } from '../services/movimientos.service.js'

export function useMovimientos({ productoId, tipo } = {}) {
  const { data, error, cargando, actualizando, recargar } = useAsync(
    () => movimientosService.listar({ productoId, tipo }),
    [productoId, tipo],
  )
  return { movimientos: data ?? [], error, cargando, actualizando, recargar }
}

export function useRegistrarMovimiento() {
  const { usuario } = useAuth()
  return useCallback(
    (datos, { stockActual } = {}) => movimientosService.registrar(datos, { usuario, stockActual }),
    [usuario],
  )
}
