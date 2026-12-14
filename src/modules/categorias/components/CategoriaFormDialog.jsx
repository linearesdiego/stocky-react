import { FormDialog } from '@/components/common/FormDialog.jsx'
import { useEnvioFormulario } from '@/hooks/useEnvioFormulario.js'
import { CategoriaForm } from './CategoriaForm.jsx'

/** Alta o edición de categoría (edita si recibe `categoria`). */
export function CategoriaFormDialog({ open, onOpenChange, categoria, onGuardar }) {
  const { errores, enviando, enviar, limpiar } = useEnvioFormulario()
  const esAlta = !categoria

  function cambiarApertura(abierto) {
    if (!abierto) limpiar()
    onOpenChange(abierto)
  }

  async function guardar(datos) {
    const { ok } = await enviar(() => onGuardar(datos), {
      exito: esAlta ? 'Categoría creada.' : 'Cambios guardados.',
    })
    if (ok) cambiarApertura(false)
  }

  return (
    <FormDialog
      open={open}
      onOpenChange={cambiarApertura}
      title={esAlta ? 'Nueva categoría' : `Editar ${categoria.nombre}`}
      formId="categoria-form"
      submitLabel={esAlta ? 'Crear categoría' : 'Guardar cambios'}
      enviando={enviando}
    >
      <CategoriaForm
        key={categoria?.id ?? 'nueva'}
        id="categoria-form"
        categoria={categoria}
        errores={errores}
        onSubmit={guardar}
      />
    </FormDialog>
  )
}
