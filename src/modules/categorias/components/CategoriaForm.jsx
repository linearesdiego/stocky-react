import { useState } from 'react'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { FormField, campoInvalido } from '@/components/common/FormField.jsx'

export function CategoriaForm({ id, categoria, errores = {}, onSubmit }) {
  const [form, setForm] = useState({
    nombre: categoria?.nombre ?? '',
    descripcion: categoria?.descripcion ?? '',
  })
  const cambiar = (campo) => (e) => setForm((f) => ({ ...f, [campo]: e.target.value }))

  return (
    <form
      id={id}
      noValidate
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit(form)
      }}
    >
      <FormField id="categoria-nombre" label="Nombre" error={errores.nombre}>
        <Input
          id="categoria-nombre"
          placeholder="Ej: Laboratorio"
          value={form.nombre}
          onChange={cambiar('nombre')}
          autoFocus
          {...campoInvalido('categoria-nombre', errores.nombre)}
        />
      </FormField>
      <FormField id="categoria-descripcion" label="Descripción (opcional)" error={errores.descripcion}>
        <Textarea
          id="categoria-descripcion"
          rows={3}
          placeholder="Qué tipo de productos agrupa"
          value={form.descripcion}
          onChange={cambiar('descripcion')}
          {...campoInvalido('categoria-descripcion', errores.descripcion)}
        />
      </FormField>
    </form>
  )
}
