import { TriangleAlertIcon } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'

export function ErrorState({ error, onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3 rounded-lg border border-destructive/40 bg-danger-soft px-6 py-10 text-center"
    >
      <TriangleAlertIcon className="size-8 text-destructive" aria-hidden="true" />
      <p className="font-medium">{error?.message ?? 'No se pudieron cargar los datos.'}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Reintentar
        </Button>
      )}
    </div>
  )
}
