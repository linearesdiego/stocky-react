import { useState } from 'react'
import { toast } from 'sonner'
import { InfoIcon, UserPlusIcon, UsersIcon } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { ROL_LABEL, nombreVisible } from '@/modules/auth/utils/usuario.rules.js'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { useUsuarios } from '../hooks/useUsuarios.js'
import { PageHeader } from '@/components/common/PageHeader.jsx'
import { AsyncContent } from '@/components/common/AsyncContent.jsx'
import { EmptyState } from '@/components/common/EmptyState.jsx'
import { ConfirmDialog } from '@/components/common/ConfirmDialog.jsx'
import { UsuariosTable } from '../components/UsuariosTable.jsx'
import { UsuarioFormDialog } from '../components/UsuarioFormDialog.jsx'

export function UsuariosPage() {
  const { usuario } = useAuth()
  const { usuarios, cargando, error, recargar, cambiarRol, cambiarEstado, crear } = useUsuarios()
  const [creando, setCreando] = useState(false)
  const [pendiente, setPendiente] = useState(null) // { usuario, rol }
  const [cambiando, setCambiando] = useState(null)
  const [aDeshabilitar, setADeshabilitar] = useState(null)

  async function confirmarCambio() {
    const { usuario: destino, rol } = pendiente
    setCambiando(destino.id)
    try {
      await cambiarRol(destino.id, rol)
      toast.success(`${nombreVisible(destino)} ahora es ${ROL_LABEL[rol].toLowerCase()}.`)
      await recargar()
    } catch (e) {
      toast.error(e.message)
      throw e
    } finally {
      setCambiando(null)
    }
  }

  async function aplicarEstado(destino, habilitado) {
    setCambiando(destino.id)
    try {
      await cambiarEstado(destino.id, habilitado)
      toast.success(
        habilitado
          ? `${nombreVisible(destino)} ya puede volver a entrar.`
          : `${nombreVisible(destino)} ya no puede entrar a Stocky.`,
      )
      await recargar()
    } catch (e) {
      toast.error(e.message)
      throw e
    } finally {
      setCambiando(null)
    }
  }

  // habilitar es inmediato; deshabilitar pide confirmación
  function onCambiarEstado(destino, habilitado) {
    if (habilitado) aplicarEstado(destino, true).catch(() => {})
    else setADeshabilitar(destino)
  }

  return (
    <>
      <PageHeader
        title="Usuarios"
        description={
          usuarios.length
            ? `${usuarios.length} usuarios · ${usuarios.filter((u) => u.rol === 'admin').length} administradores`
            : 'Quién tiene acceso a Stocky y con qué rol.'
        }
        actions={
          <Button onClick={() => setCreando(true)}>
            <UserPlusIcon /> Nuevo usuario
          </Button>
        }
      />

      <div className="mb-4 flex gap-3 rounded-lg border bg-card p-4 text-sm text-muted-foreground">
        <InfoIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <p>
          El <strong>empleado</strong> ve el inventario y registra ventas; el <strong>administrador</strong>{' '}
          además gestiona productos, categorías, proveedores, compras, ajustes y usuarios. No podés cambiar tu
          propio rol ni deshabilitar tu cuenta. Un usuario deshabilitado no puede iniciar sesión.
        </p>
      </div>

      <AsyncContent
        cargando={cargando}
        error={error}
        onRetry={recargar}
        vacio={!usuarios.length}
        empty={<EmptyState icon={UsersIcon} title="No hay usuarios" />}
      >
        <UsuariosTable
          usuarios={usuarios}
          usuarioActualId={usuario.id}
          cambiando={cambiando}
          onCambiarRol={(u, rol) => setPendiente({ usuario: u, rol })}
          onCambiarEstado={onCambiarEstado}
        />
      </AsyncContent>

      <UsuarioFormDialog
        open={creando}
        onOpenChange={setCreando}
        onCrear={async (datos) => {
          const resultado = await crear(datos)
          recargar()
          return resultado
        }}
      />

      <ConfirmDialog
        open={!!pendiente}
        onOpenChange={(abierto) => !abierto && setPendiente(null)}
        title="¿Cambiar el rol?"
        description={
          pendiente &&
          `${nombreVisible(pendiente.usuario)} va a pasar de ${ROL_LABEL[pendiente.usuario.rol].toLowerCase()} a ${ROL_LABEL[pendiente.rol].toLowerCase()}.`
        }
        confirmLabel="Cambiar rol"
        onConfirm={confirmarCambio}
      />

      <ConfirmDialog
        open={!!aDeshabilitar}
        onOpenChange={(abierto) => !abierto && setADeshabilitar(null)}
        title={`¿Deshabilitar a ${aDeshabilitar ? nombreVisible(aDeshabilitar) : ''}?`}
        description="No va a poder entrar a Stocky hasta que lo vuelvas a habilitar. Sus datos y movimientos no se borran."
        confirmLabel="Deshabilitar"
        destructive
        onConfirm={() => aplicarEstado(aDeshabilitar, false)}
      />
    </>
  )
}
