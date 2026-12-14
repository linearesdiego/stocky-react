import { useCallback, useMemo } from 'react'
import { toast } from 'sonner'
import { useAsync } from '@/hooks/useAsync.js'
import { useParametrosUrl } from '@/hooks/useParametrosUrl.js'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { dashboardService } from '../services/dashboard.service.js'
import { reportesService } from '../services/reportes.service.js'
import { leerRango } from '../utils/rango.js'

/** Datos del inicio, con el período leído de la URL (?desde=&hasta=). */
export function useDashboard() {
  const { usuario } = useAuth()
  const { leer, cambiar } = useParametrosUrl()
  const desde = leer('desde')
  const hasta = leer('hasta')
  const rango = useMemo(() => leerRango({ desde, hasta }), [desde, hasta])

  const { data, error, cargando, actualizando, recargar } = useAsync(
    () => dashboardService.obtener({ usuario, rango }),
    [usuario, rango],
  )

  const cambiarRango = useCallback((nuevo) => cambiar(nuevo), [cambiar])

  const descargarVentas = useCallback(
    () => reportesService.descargarVentas({ usuario, rango }).catch((e) => toast.error(e.message)),
    [usuario, rango],
  )
  const descargarStock = useCallback(
    () => reportesService.descargarStock({ usuario }).catch((e) => toast.error(e.message)),
    [usuario],
  )

  return {
    datos: data,
    error,
    cargando,
    actualizando,
    recargar,
    rango,
    cambiarRango,
    descargarVentas,
    descargarStock,
  }
}
