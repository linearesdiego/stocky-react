import { useDeferredValue, useMemo } from 'react'
import { HistoryIcon } from 'lucide-react'
import { ACCION_AUDITORIA_LABEL } from '../utils/auditoria.constants.js'
import { useAuditoria } from '../hooks/useAuditoria.js'
import { useCategorias } from '@/modules/categorias/hooks/useCategorias.js'
import { useProveedores } from '@/modules/proveedores/hooks/useProveedores.js'
import { paginar } from '@/lib/paginacion.js'
import { useParametrosUrl } from '@/hooks/useParametrosUrl.js'
import { SearchInput } from '@/components/common/SearchInput.jsx'
import { Paginacion } from '@/components/common/Paginacion.jsx'
import { PageHeader } from '@/components/common/PageHeader.jsx'
import { AsyncContent } from '@/components/common/AsyncContent.jsx'
import { EmptyState } from '@/components/common/EmptyState.jsx'
import { SegmentedFilter } from '@/components/common/SegmentedFilter.jsx'
import { AuditoriaTable } from '../components/AuditoriaTable.jsx'

const POR_PAGINA = 15

const OPCIONES = [
  { value: 'todas', label: 'Todas' },
  ...Object.entries(ACCION_AUDITORIA_LABEL).map(([value, label]) => ({ value, label })),
]

export function AuditoriaPage() {
  const { leer, cambiar, pagina } = useParametrosUrl()
  const accion = leer('accion', 'todas')
  const busqueda = leer('q')
  const busquedaDiferida = useDeferredValue(busqueda)
  const { registros, cargando, error, recargar } = useAuditoria({
    accion: accion === 'todas' ? undefined : accion,
  })
  const { categorias } = useCategorias()
  const { proveedores } = useProveedores()

  const nombres = useMemo(
    () => ({
      categorias: new Map(categorias.map((c) => [c.id, c.nombre])),
      proveedores: new Map(proveedores.map((p) => [p.id, p.nombre])),
    }),
    [categorias, proveedores],
  )

  const filtrados = useMemo(() => {
    const texto = busquedaDiferida.trim().toLowerCase()
    if (!texto) return registros
    return registros.filter((r) => (r.productoNombre ?? '').toLowerCase().includes(texto))
  }, [registros, busquedaDiferida])
  const pag = paginar(filtrados, pagina, POR_PAGINA)

  return (
    <>
      <PageHeader
        title="Auditoría"
        description="Quién creó, editó o eliminó productos, y qué cambió. Los cambios de stock están en Ventas y compras."
      />
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SearchInput value={busqueda} onChange={(q) => cambiar({ q })} placeholder="Buscar por producto" />
        <SegmentedFilter
          value={accion}
          onChange={(a) => cambiar({ accion: a === 'todas' ? null : a })}
          opciones={OPCIONES}
          label="Filtrar por acción"
        />
      </div>
      <AsyncContent
        cargando={cargando}
        error={error}
        onRetry={recargar}
        vacio={!filtrados.length}
        empty={
          <EmptyState
            icon={HistoryIcon}
            title="Sin registros"
            description={
              busqueda ? `No hay cambios para “${busqueda}”.` : 'Todavía no hay cambios en productos.'
            }
          />
        }
      >
        <AuditoriaTable registros={pag.items} nombres={nombres} />
        <Paginacion
          pagina={pag.pagina}
          totalPaginas={pag.totalPaginas}
          onCambiar={(n) => cambiar({ pagina: n })}
        />
      </AsyncContent>
    </>
  )
}
