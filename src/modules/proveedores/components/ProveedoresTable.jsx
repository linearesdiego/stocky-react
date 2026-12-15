import { MailIcon, PhoneIcon } from 'lucide-react'
import { formatearNumero } from '@/lib/format.js'
import { RowActions } from '@/components/common/RowActions.jsx'
import { ResponsiveTable } from '@/components/common/ResponsiveTable.jsx'

function Contacto({ proveedor: p }) {
  if (!p.telefono && !p.email) return <span className="text-muted-foreground">—</span>
  return (
    <>
      {p.telefono && (
        <p className="flex items-center gap-1.5">
          <PhoneIcon className="size-3 shrink-0 text-muted-foreground" aria-hidden="true" />
          <a href={`tel:${p.telefono}`} className="hover:underline">
            {p.telefono}
          </a>
        </p>
      )}
      {p.email && (
        <p className="flex min-w-0 items-center gap-1.5">
          <MailIcon className="size-3 shrink-0 text-muted-foreground" aria-hidden="true" />
          <a href={`mailto:${p.email}`} className="truncate hover:underline">
            {p.email}
          </a>
        </p>
      )}
    </>
  )
}

export function ProveedoresTable({ proveedores, esAdmin, onEditar, onEliminar }) {
  const columnas = [
    {
      id: 'proveedor',
      header: 'Proveedor',
      className: 'max-w-64',
      card: 'titulo',
      cell: (p) => (
        <>
          <p className="truncate font-medium">{p.nombre}</p>
          {p.direccion && <p className="truncate text-xs text-muted-foreground">{p.direccion}</p>}
        </>
      ),
    },
    {
      id: 'cuit',
      header: 'CUIT',
      className: 'font-mono text-sm text-muted-foreground',
      cell: (p) => p.cuit || '—',
      cardCell: (p) => <span className="font-mono text-muted-foreground">{p.cuit || '—'}</span>,
    },
    {
      id: 'contacto',
      header: 'Contacto',
      className: 'text-sm',
      card: 'ancho',
      cell: (p) => <Contacto proveedor={p} />,
    },
    {
      id: 'productos',
      header: 'Productos',
      headClassName: 'text-right',
      className: 'text-right tabular-nums',
      cell: (p) => formatearNumero(p.cantidadProductos),
    },
    esAdmin && {
      id: 'acciones',
      header: <span className="sr-only">Acciones</span>,
      className: 'w-24',
      card: 'acciones',
      cell: (p) => (
        <RowActions nombre={p.nombre} onEditar={() => onEditar(p)} onEliminar={() => onEliminar(p)} />
      ),
    },
  ]

  return <ResponsiveTable items={proveedores} columns={columnas} label="Proveedores" />
}
