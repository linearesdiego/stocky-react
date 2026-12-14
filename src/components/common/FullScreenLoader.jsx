import { Logo } from '@/components/common/Logo.jsx'
import { Spinner } from '@/components/common/Spinner.jsx'

export function FullScreenLoader() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4" role="status">
      <Logo size="lg" />
      <Spinner className="size-6 text-muted-foreground" />
      <span className="sr-only">Cargando…</span>
    </div>
  )
}
