import { ErrorState } from '@/components/common/ErrorState.jsx'
import { LoadingState } from '@/components/common/LoadingState.jsx'

/** Muestra cargando / error / vacío / contenido según el estado de un pedido. */
export function AsyncContent({ cargando, error, onRetry, vacio, empty, children }) {
  if (cargando) return <LoadingState />
  if (error) return <ErrorState error={error} onRetry={onRetry} />
  if (vacio) return empty
  return children
}
