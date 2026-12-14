import { useDeferredValue, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { PlusIcon, TruckIcon } from 'lucide-react'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { AdminOnly } from '@/modules/auth/components/AdminOnly.jsx'
import { Button } from '@/components/ui/button.jsx'
import { PageHeader } from '@/components/common/PageHeader.jsx'
import { AsyncContent } from '@/components/common/AsyncContent.jsx'
import { EmptyState } from '@/components/common/EmptyState.jsx'
import { ConfirmDialog } from '@/components/common/ConfirmDialog.jsx'
import { SearchInput } from '@/components/common/SearchInput.jsx'
import { useProveedorAcciones, useProveedores } from '../hooks/useProveedores.js'
import { ProveedoresTable } from '../components/ProveedoresTable.jsx'
import { ProveedorFormDialog } from '../components/ProveedorFormDialog.jsx'

export function ProveedoresPage() {
  const { esAdmin } = useAuth()
  const { proveedores, cargando, error, recargar } = useProveedores()
  const { crear, editar, eliminar } = useProveedorAcciones()
  const [busqueda, setBusqueda] = useState('')
  const texto = useDeferredValue(busqueda).trim().toLowerCase()
  const [formulario, setFormulario] = useState({ abierto: false, proveedor: null })
  const [aEliminar, setAEliminar] = useState(null)

  const filtrados = useMemo(
    () =>
      proveedores.filter(
        (p) => !texto || [p.nombre, p.cuit, p.email, p.telefono].join(' ').toLowerCase().includes(texto),
      ),
    [proveedores, texto],
  )

  async function confirmarEliminar() {
    try {
      await eliminar(aEliminar.id)
      toast.success(`Se eliminó el proveedor ${aEliminar.nombre}.`)
      recargar()
    } catch (e) {
      toast.error(e.message)
      throw e
    }
  }

  const nuevo = (
    <AdminOnly>
      <Button onClick={() => setFormulario({ abierto: true, proveedor: null })}>
        <PlusIcon /> Nuevo proveedor
      </Button>
    </AdminOnly>
  )

  return (
    <>
      <PageHeader title="Proveedores" description="A quién se le compra la mercadería." actions={nuevo} />

      <AsyncContent
        cargando={cargando}
        error={error}
        onRetry={recargar}
        vacio={!proveedores.length}
        empty={<EmptyState icon={TruckIcon} title="Todavía no hay proveedores" action={nuevo} />}
      >
        <SearchInput
          value={busqueda}
          onChange={setBusqueda}
          placeholder="Buscar por nombre, CUIT, email…"
          className="mb-4 sm:w-80"
        />
        {filtrados.length ? (
          <ProveedoresTable
            proveedores={filtrados}
            esAdmin={esAdmin}
            onEditar={(proveedor) => setFormulario({ abierto: true, proveedor })}
            onEliminar={setAEliminar}
          />
        ) : (
          <EmptyState icon={TruckIcon} title="No hay proveedores que coincidan" />
        )}
      </AsyncContent>

      <ProveedorFormDialog
        open={formulario.abierto}
        onOpenChange={(abierto) => setFormulario((f) => ({ ...f, abierto }))}
        proveedor={formulario.proveedor}
        onGuardar={async (datos) => {
          if (formulario.proveedor) await editar(formulario.proveedor.id, datos)
          else await crear(datos)
          recargar()
        }}
      />

      <ConfirmDialog
        open={!!aEliminar}
        onOpenChange={(abierto) => !abierto && setAEliminar(null)}
        title={`¿Eliminar a ${aEliminar?.nombre ?? 'este proveedor'}?`}
        description={
          aEliminar?.cantidadProductos
            ? `Sus ${aEliminar.cantidadProductos} productos no se borran: quedan sin proveedor.`
            : 'No tiene productos asociados.'
        }
        confirmLabel="Eliminar"
        destructive
        onConfirm={confirmarEliminar}
      />
    </>
  )
}
