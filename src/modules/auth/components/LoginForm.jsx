import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { FormField, campoInvalido } from '@/components/common/FormField.jsx'
import { Spinner } from '@/components/common/Spinner.jsx'

function BotonIngresar() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending && <Spinner />}
      {pending ? 'Ingresando…' : 'Iniciar sesión'}
    </Button>
  )
}

/**
 * Formulario de login con las acciones de React 19 (useActionState + useFormStatus).
 * @param {{ onLogin: (credenciales: { email: string, password: string }) => Promise<unknown> }} props
 */
export function LoginForm({ onLogin }) {
  const [estado, accion] = useActionState(
    async (_anterior, formData) => {
      const email = String(formData.get('email') ?? '')
      try {
        await onLogin({ email, password: String(formData.get('password') ?? '') })
        return { email }
      } catch (error) {
        return { email, message: error.message, errores: error.errores ?? {} }
      }
    },
    { email: '' },
  )

  const errores = estado.errores ?? {}

  return (
    <form action={accion} className="grid gap-4" noValidate>
      <FormField id="email" label="Email" error={errores.email}>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="tu@email.com"
          required
          defaultValue={estado.email}
          key={estado.email}
          {...campoInvalido('email', errores.email || (estado.message && !errores.password))}
        />
      </FormField>
      <FormField id="password" label="Contraseña" error={errores.password}>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Tu contraseña"
          required
          {...campoInvalido('password', errores.password)}
        />
      </FormField>

      {estado.message && !Object.keys(errores).length && (
        <p className="text-sm text-destructive" role="alert">
          {estado.message}
        </p>
      )}

      <BotonIngresar />
    </form>
  )
}
