import { Logo } from '@/components/common/Logo.jsx'

/** Se muestra si falta el .env: evita una pantalla en blanco. */
export function ConfigFaltantePage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center">
      <title>Falta configuración · Stocky</title>
      <Logo size="lg" />
      <h1 className="text-2xl font-bold">Falta conectar Supabase</h1>
      <p className="max-w-lg text-muted-foreground">
        Creá un archivo <code className="font-mono">.env</code> en la raíz del proyecto (copiá{' '}
        <code className="font-mono">.env.example</code>) con{' '}
        <code className="font-mono">VITE_SUPABASE_URL</code> y{' '}
        <code className="font-mono">VITE_SUPABASE_PUBLISHABLE_KEY</code>. Los sacás de Supabase &gt; Project
        Settings &gt; API. Después reiniciá <code className="font-mono">npm run dev</code>.
      </p>
    </main>
  )
}
