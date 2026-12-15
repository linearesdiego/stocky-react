import { formatearNumero } from '@/lib/format.js'
import { RowActions } from '@/components/common/RowActions.jsx'
import { ResponsiveTable } from '@/components/common/ResponsiveTable.jsx'

export function CategoriasTable({ categorias, esAdmin, onEditar, onEliminar }) {
  const columnas = [
    {
      id: 'nombre',
      header: 'Categoría',
      className: 'font-medium',
      card: 'titulo',
      cell: (c) => c.nombre,
      cardCell: (c) => <p className="font-medium">{c.nombre}</p>,
    },
    {
      id: 'descripcion',
      header: 'Descripción',
      className: 'max-w-md truncate text-muted-foreground',
      card: 'ancho',
      cell: (c) => c.descripcion || '—',
    },
    {
      id: 'productos',
      header: 'Productos',
      headClassName: 'text-right',
      className: 'text-right tabular-nums',
      cell: (c) => formatearNumero(c.cantidadProductos),
    },
    esAdmin && {
      id: 'acciones',
      header: <span className="sr-only">Acciones</span>,
      className: 'w-24',
      card: 'acciones',
      cell: (c) => (
        <RowActions nombre={c.nombre} onEditar={() => onEditar(c)} onEliminar={() => onEliminar(c)} />
      ),
    },
  ]

  return <ResponsiveTable items={categorias} columns={columnas} label="Categorías" />
}
