import { ESTADO_STOCK, ESTADO_STOCK_LABEL } from '../utils/producto.rules.js'
import { SearchInput } from '@/components/common/SearchInput.jsx'
import { SegmentedFilter } from '@/components/common/SegmentedFilter.jsx'

export function ProductosToolbar({ busqueda, onBusqueda, estado, onEstado, conteos }) {
  const opciones = [
    { value: 'todos', label: 'Todos', count: conteos.todos },
    ...Object.values(ESTADO_STOCK).map((e) => ({
      value: e,
      label: ESTADO_STOCK_LABEL[e],
      count: conteos[e],
    })),
  ]
  return (
    <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <SearchInput
        value={busqueda}
        onChange={onBusqueda}
        placeholder="Buscar por nombre, código, categoría…"
        className="lg:w-80"
      />
      <SegmentedFilter value={estado} onChange={onEstado} opciones={opciones} label="Filtrar por estado" />
    </div>
  )
}
