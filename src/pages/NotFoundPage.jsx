import { Link } from 'react-router'
import { Button } from '@/components/ui/button.jsx'
import { Logo } from '@/components/common/Logo.jsx'

export function NotFoundPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center">
      <title>Página no encontrada · Stocky</title>
      <Logo size="lg" />
      <h1 className="text-3xl font-bold">Esta página no existe</h1>
      <p className="text-muted-foreground">Puede que el enlace esté mal o que la página se haya movido.</p>
      <Button asChild>
        <Link to="/dashboard">Ir al inicio</Link>
      </Button>
    </main>
  )
}
