import { useState } from 'react'
import { Input } from '@/components/ui/input.jsx'
import { FormField, campoInvalido } from '@/components/common/FormField.jsx'

const CAMPOS = ['nombre', 'cuit', 'telefono', 'email', 'direccion']

export function ProveedorForm({ id, proveedor, errores = {}, onSubmit }) {
  const [form, setForm] = useState(() => Object.fromEntries(CAMPOS.map((c) => [c, proveedor?.[c] ?? ''])))
  const cambiar = (campo) => (e) => setForm((f) => ({ ...f, [campo]: e.target.value }))
  const props = (campo) => ({
    id: `proveedor-${campo}`,
    value: form[campo],
    onChange: cambiar(campo),
    ...campoInvalido(`proveedor-${campo}`, errores[campo]),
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
      <FormField
        id="proveedor-nombre"
        label="Nombre o razón social"
        error={errores.nombre}
        className="sm:col-span-2"
      >
        <Input placeholder="Ej: Droguería del Centro" autoFocus {...props('nombre')} />
      </FormField>
      <FormField id="proveedor-cuit" label="CUIT (opcional)" error={errores.cuit}>
        <Input placeholder="30-71234567-8" inputMode="numeric" className="font-mono" {...props('cuit')} />
      </FormField>
      <FormField id="proveedor-telefono" label="Teléfono (opcional)" error={errores.telefono}>
        <Input type="tel" placeholder="011 4321-0000" {...props('telefono')} />
      </FormField>
      <FormField
        id="proveedor-email"
        label="Email (opcional)"
        error={errores.email}
        className="sm:col-span-2"
      >
        <Input type="email" placeholder="ventas@proveedor.com.ar" {...props('email')} />
      </FormField>
      <FormField
        id="proveedor-direccion"
        label="Dirección (opcional)"
        error={errores.direccion}
        className="sm:col-span-2"
      >
        <Input placeholder="Calle, número, localidad" {...props('direccion')} />
      </FormField>
    </form>
  )
}
