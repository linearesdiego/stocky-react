import { FormDialog } from '@/components/common/FormDialog.jsx'
import { useEnvioFormulario } from '@/hooks/useEnvioFormulario.js'
import { ProveedorForm } from './ProveedorForm.jsx'

/** Alta o edición de proveedor (edita si recibe `proveedor`). */
export function ProveedorFormDialog({ open, onOpenChange, proveedor, onGuardar }) {
  const { errores, enviando, enviar, limpiar } = useEnvioFormulario()
  const esAlta = !proveedor

  function cambiarApertura(abierto) {
    if (!abierto) limpiar()
    onOpenChange(abierto)
  }

  async function guardar(datos) {
    const { ok } = await enviar(() => onGuardar(datos), {
      exito: esAlta ? 'Proveedor creado.' : 'Cambios guardados.',
    })
    if (ok) cambiarApertura(false)
  }

  return (
    <FormDialog
      open={open}
      onOpenChange={cambiarApertura}
      title={esAlta ? 'Nuevo proveedor' : `Editar ${proveedor.nombre}`}
      formId="proveedor-form"
      submitLabel={esAlta ? 'Crear proveedor' : 'Guardar cambios'}
      enviando={enviando}
      className="sm:max-w-xl"
    >
      <ProveedorForm
        key={proveedor?.id ?? 'nuevo'}
        id="proveedor-form"
        proveedor={proveedor}
        errores={errores}
        onSubmit={guardar}
      />
    </FormDialog>
  )
}
