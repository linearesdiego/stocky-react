import { useState } from 'react'
import { Input } from '@/components/ui/input.jsx'
import { FormField, campoInvalido } from '@/components/common/FormField.jsx'
import { PASSWORD_MINIMO } from '../utils/nuevoUsuario.rules.js'
import { RolSelect } from './RolSelect.jsx'

export function UsuarioForm({ id, errores = {}, onSubmit }) {
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    password: '',
    repetirPassword: '',
    rol: 'empleado',
  })
  const cambiar = (campo) => (v) => setForm((f) => ({ ...f, [campo]: v?.target ? v.target.value : v }))
  const props = (campo) => ({
    id: `usuario-${campo}`,
    value: form[campo],
    onChange: cambiar(campo),
    ...campoInvalido(`usuario-${campo}`, errores[campo]),
  })

  return (
    <form
      id={id}
      noValidate
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit(form)
      }}
    >
      <FormField id="usuario-nombre" label="Nombre" error={errores.nombre} className="sm:col-span-2">
        <Input placeholder="Nombre y apellido" autoFocus autoComplete="off" {...props('nombre')} />
      </FormField>
      <FormField id="usuario-email" label="Email" error={errores.email}>
        <Input type="email" placeholder="persona@facultad.edu.ar" autoComplete="off" {...props('email')} />
      </FormField>
      <FormField id="usuario-rol" label="Rol" error={errores.rol}>
        <RolSelect id="usuario-rol" value={form.rol} onChange={cambiar('rol')} />
      </FormField>
      <FormField id="usuario-password" label="Contraseña" error={errores.password}>
        <Input
          type="password"
          placeholder={`Mínimo ${PASSWORD_MINIMO} caracteres`}
          autoComplete="new-password"
          {...props('password')}
        />
      </FormField>
      <FormField id="usuario-repetirPassword" label="Repetir contraseña" error={errores.repetirPassword}>
        <Input
          type="password"
          placeholder="La misma de nuevo"
          autoComplete="new-password"
          {...props('repetirPassword')}
        />
      </FormField>
    </form>
  )
}
