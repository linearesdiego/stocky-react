import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { PackageSearchIcon, PlusIcon, RefreshCwIcon, UploadIcon } from 'lucide-react'
import { paginar } from '@/lib/paginacion.js'
import { Paginacion } from '@/components/common/Paginacion.jsx'
import { ImportarProductosDialog } from '../components/ImportarProductosDialog.jsx'
import { ESTADO_STOCK } from '../utils/producto.rules.js'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { useFiltroProductos, useProductoAcciones, useProductos } from '../hooks/useProductos.js'
import { Button } from '@/components/ui/button.jsx'
import { PageHeader } from '@/components/common/PageHeader.jsx'
import { AsyncContent } from '@/components/common/AsyncContent.jsx'
import { EmptyState } from '@/components/common/EmptyState.jsx'
import { ConfirmDialog } from '@/components/common/ConfirmDialog.jsx'
import { AdminOnly } from '@/modules/auth/components/AdminOnly.jsx'
import { InventarioResumen } from '../components/InventarioResumen.jsx'
import { ProductosToolbar } from '../components/ProductosToolbar.jsx'
import { ProductosTable } from '../components/ProductosTable.jsx'
import { ProductoFormDialog } from '../components/ProductoFormDialog.jsx'
import { MovimientoFormDialog } from '@/modules/movimientos/components/MovimientoFormDialog.jsx'

const POR_PAGINA = 10

const SIN_DIALOGO = { tipo: null, producto: null, tipoMovimiento: 'venta', modoForm: 'crear' }

export function ProductosPage() {
  const { esAdmin } = useAuth()
  const navigate = useNavigate()
  const { productos, cargando, actualizando, error, recargar } = useProductos()
  const { crear, editar, eliminar } = useProductoAcciones()
  const filtro = useFiltroProductos(productos)
  const [dialogo, setDialogo] = useState(SIN_DIALOGO)
  const pag = paginar(filtro.filtrados, filtro.pagina, POR_PAGINA)

  const conteos = useMemo(() => {
    const base = { todos: productos.length }
    Object.values(ESTADO_STOCK).forEach((e) => (base[e] = productos.filter((p) => p.estado === e).length))
    return base
  }, [productos])

  const abrir = (tipo, producto = null, tipoMovimiento = 'venta') =>
    setDialogo((d) => ({
      tipo,
      producto,
      tipoMovimiento,
      modoForm: tipo === 'crear' || tipo === 'editar' ? tipo : d.modoForm,
    }))
  // se conserva el producto mientras se cierra, para que la animación no muestre el modal vacío
  const cerrar = (abierto) => !abierto && setDialogo((d) => ({ ...d, tipo: null }))

  function onAccion(accion, producto) {
    if (accion === 'historial') return navigate(`/movimientos?producto=${producto.id}`)
    if (['venta', 'compra', 'ajuste'].includes(accion)) return abrir('movimiento', producto, accion)
    abrir(accion, producto)
  }

  async function confirmarEliminar() {
    try {
      await eliminar(dialogo.producto.id)
      toast.success(`Se eliminó ${dialogo.producto.nombre}.`)
      recargar()
    } catch (e) {
      toast.error(e.message)
      throw e // el modal queda abierto
    }
  }

  return (
    <>
      <PageHeader
        title="Productos"
        description="Inventario de la facultad: stock, estado y precios."
        actions={
          <>
            <Button
              variant="outline"
              onClick={recargar}
              disabled={actualizando}
              aria-label="Actualizar lista"
            >
              <RefreshCwIcon className={actualizando ? 'animate-spin' : undefined} />
              <span className="hidden sm:inline">Actualizar</span>
            </Button>
            <AdminOnly>
              <Button variant="outline" onClick={() => abrir('importar')}>
                <UploadIcon /> Importar CSV
              </Button>
              <Button onClick={() => abrir('crear')}>
                <PlusIcon /> Nuevo producto
              </Button>
            </AdminOnly>
          </>
        }
      />

      <AsyncContent
        cargando={cargando}
        error={error}
        onRetry={recargar}
        vacio={!productos.length}
        empty={
          <EmptyState
            title="Todavía no hay productos"
            description={
              esAdmin
                ? 'Dá de alta el primero para empezar a controlar el stock.'
                : 'Cuando el administrador cargue productos, los vas a ver acá.'
            }
            action={
              <AdminOnly>
                <div className="flex flex-wrap justify-center gap-2">
                  <Button variant="outline" onClick={() => abrir('importar')}>
                    <UploadIcon /> Importar CSV
                  </Button>
                  <Button onClick={() => abrir('crear')}>
                    <PlusIcon /> Nuevo producto
                  </Button>
                </div>
              </AdminOnly>
            }
          />
        }
      >
        <InventarioResumen productos={productos} mostrarValor={esAdmin} />
        <ProductosToolbar
          busqueda={filtro.busqueda}
          onBusqueda={filtro.setBusqueda}
          estado={filtro.estado}
          onEstado={filtro.setEstado}
          conteos={conteos}
        />
        {filtro.filtrados.length ? (
          <>
            <ProductosTable productos={pag.items} esAdmin={esAdmin} onAccion={onAccion} />
            <Paginacion pagina={pag.pagina} totalPaginas={pag.totalPaginas} onCambiar={filtro.setPagina} />
          </>
        ) : (
          <EmptyState
            icon={PackageSearchIcon}
            title="No hay productos que coincidan"
            description="Probá con otra búsqueda o cambiá el filtro de estado."
          />
        )}
      </AsyncContent>

      <ProductoFormDialog
        open={dialogo.tipo === 'crear' || dialogo.tipo === 'editar'}
        onOpenChange={cerrar}
        producto={dialogo.modoForm === 'editar' ? dialogo.producto : null}
        onGuardar={async (datos) => {
          if (dialogo.modoForm === 'editar') await editar(dialogo.producto.id, datos)
          else await crear(datos)
          recargar()
        }}
      />

      <MovimientoFormDialog
        open={dialogo.tipo === 'movimiento'}
        onOpenChange={cerrar}
        producto={dialogo.producto}
        tipoInicial={dialogo.tipoMovimiento}
        onRegistrado={recargar}
      />

      <ImportarProductosDialog
        open={dialogo.tipo === 'importar'}
        onOpenChange={cerrar}
        onImportado={recargar}
      />

      <ConfirmDialog
        open={dialogo.tipo === 'eliminar'}
        onOpenChange={cerrar}
        title={`¿Eliminar ${dialogo.producto?.nombre ?? 'el producto'}?`}
        description="También se borra su historial de movimientos. La baja queda registrada en la auditoría."
        confirmLabel="Eliminar"
        destructive
        onConfirm={confirmarEliminar}
      />
    </>
  )
}
