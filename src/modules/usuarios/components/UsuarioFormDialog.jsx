import { toast } from 'sonner'
import { FormDialog } from '@/components/common/FormDialog.jsx'
import { useEnvioFormulario } from '@/hooks/useEnvioFormulario.js'
import { UsuarioForm } from './UsuarioForm.jsx'

export function UsuarioFormDialog({ open, onOpenChange, onCrear }) {
  const { errores, enviando, enviar, limpiar } = useEnvioFormulario()

  function cambiarApertura(abierto) {
    if (!abierto) limpiar()
    onOpenChange(abierto)
  }

  async function guardar(datos) {
    const { ok, resultado } = await enviar(() => onCrear(datos))
    if (!ok) return
    if (resultado.requiereConfirmacion) {
      toast.success(
        `Usuario creado. Le llegó un email a ${datos.email} para confirmar la cuenta antes de entrar.`,
      )
    } else {
      toast.success(`Usuario creado. Ya puede entrar con ${datos.email}.`)
    }
    cambiarApertura(false)
  }

  return (
    <FormDialog
      open={open}
      onOpenChange={cambiarApertura}
      title="Nuevo usuario"
      description="Pasale el email y la contraseña a la persona para que entre a Stocky."
      formId="usuario-form"
      submitLabel="Crear usuario"
      enviando={enviando}
      className="sm:max-w-xl"
    >
      <UsuarioForm id="usuario-form" errores={errores} onSubmit={guardar} />
    </FormDialog>
  )
}
