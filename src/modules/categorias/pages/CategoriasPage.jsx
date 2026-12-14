import { useDeferredValue, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { PlusIcon, TagsIcon } from 'lucide-react'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { AdminOnly } from '@/modules/auth/components/AdminOnly.jsx'
import { Button } from '@/components/ui/button.jsx'
import { PageHeader } from '@/components/common/PageHeader.jsx'
import { AsyncContent } from '@/components/common/AsyncContent.jsx'
import { EmptyState } from '@/components/common/EmptyState.jsx'
import { ConfirmDialog } from '@/components/common/ConfirmDialog.jsx'
import { SearchInput } from '@/components/common/SearchInput.jsx'
import { useCategoriaAcciones, useCategorias } from '../hooks/useCategorias.js'
import { CategoriasTable } from '../components/CategoriasTable.jsx'
import { CategoriaFormDialog } from '../components/CategoriaFormDialog.jsx'

export function CategoriasPage() {
  const { esAdmin } = useAuth()
  const { categorias, cargando, error, recargar } = useCategorias()
  const { crear, editar, eliminar } = useCategoriaAcciones()
  const [busqueda, setBusqueda] = useState('')
  const texto = useDeferredValue(busqueda).trim().toLowerCase()
  const [formulario, setFormulario] = useState({ abierto: false, categoria: null })
  const [aEliminar, setAEliminar] = useState(null)

  const filtradas = useMemo(
    () => categorias.filter((c) => !texto || `${c.nombre} ${c.descripcion}`.toLowerCase().includes(texto)),
    [categorias, texto],
  )

  async function confirmarEliminar() {
    try {
      await eliminar(aEliminar.id)
      toast.success(`Se eliminó la categoría ${aEliminar.nombre}.`)
      recargar()
    } catch (e) {
      toast.error(e.message)
      throw e
    }
  }

  const nueva = (
    <AdminOnly>
      <Button onClick={() => setFormulario({ abierto: true, categoria: null })}>
        <PlusIcon /> Nueva categoría
      </Button>
    </AdminOnly>
  )

  return (
    <>
      <PageHeader
        title="Categorías"
        description="Cómo se agrupan los productos del inventario."
        actions={nueva}
      />

      <AsyncContent
        cargando={cargando}
        error={error}
        onRetry={recargar}
        vacio={!categorias.length}
        empty={<EmptyState icon={TagsIcon} title="Todavía no hay categorías" action={nueva} />}
      >
        <SearchInput
          value={busqueda}
          onChange={setBusqueda}
          placeholder="Buscar categoría…"
          className="mb-4 sm:w-80"
        />
        {filtradas.length ? (
          <CategoriasTable
            categorias={filtradas}
            esAdmin={esAdmin}
            onEditar={(categoria) => setFormulario({ abierto: true, categoria })}
            onEliminar={setAEliminar}
          />
        ) : (
          <EmptyState icon={TagsIcon} title="No hay categorías que coincidan" />
        )}
      </AsyncContent>

      <CategoriaFormDialog
        open={formulario.abierto}
        onOpenChange={(abierto) => setFormulario((f) => ({ ...f, abierto }))}
        categoria={formulario.categoria}
        onGuardar={async (datos) => {
          if (formulario.categoria) await editar(formulario.categoria.id, datos)
          else await crear(datos)
          recargar()
        }}
      />

      <ConfirmDialog
        open={!!aEliminar}
        onOpenChange={(abierto) => !abierto && setAEliminar(null)}
        title={`¿Eliminar la categoría ${aEliminar?.nombre ?? ''}?`}
        description={
          aEliminar?.cantidadProductos
            ? `Sus ${aEliminar.cantidadProductos} productos no se borran: quedan sin categoría.`
            : 'No tiene productos asociados.'
        }
        confirmLabel="Eliminar"
        destructive
        onConfirm={confirmarEliminar}
      />
    </>
  )
}
