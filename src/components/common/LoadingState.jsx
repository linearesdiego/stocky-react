import { Spinner } from '@/components/common/Spinner.jsx'

export function LoadingState({ label = 'Cargando…' }) {
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-muted-foreground" role="status">
      <Spinner />
      <span>{label}</span>
    </div>
  )
}
