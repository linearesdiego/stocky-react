import { useLocation, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { LoginForm } from '../components/LoginForm.jsx'

export function LoginPage() {
  const { iniciarSesion } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  async function ingresar(credenciales) {
    await iniciarSesion(credenciales)
    navigate(location.state?.desde ?? '/dashboard', { replace: true })
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4">
      <title>Iniciar sesión · Stocky</title>
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center text-center">
          <img src="/favicon.svg" alt="" className="mx-auto mb-2 size-12" />
          <CardTitle className="font-display text-2xl text-primary">stocky</CardTitle>
          <CardDescription>Ingresá con tu cuenta de la facultad.</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm onLogin={ingresar} />
        </CardContent>
      </Card>
    </main>
  )
}
