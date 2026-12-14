import { MailIcon, PhoneIcon } from 'lucide-react'
import { formatearNumero } from '@/lib/format.js'
import { RowActions } from '@/components/common/RowActions.jsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'

export function ProveedoresTable({ proveedores, esAdmin, onEditar, onEliminar }) {
  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Proveedor</TableHead>
            <TableHead>CUIT</TableHead>
            <TableHead>Contacto</TableHead>
            <TableHead className="text-right">Productos</TableHead>
            {esAdmin && (
              <TableHead>
                <span className="sr-only">Acciones</span>
              </TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {proveedores.map((p) => (
            <TableRow key={p.id}>
              <TableCell className="max-w-64">
                <p className="truncate font-medium">{p.nombre}</p>
                {p.direccion && <p className="truncate text-xs text-muted-foreground">{p.direccion}</p>}
              </TableCell>
              <TableCell className="font-mono text-sm text-muted-foreground">{p.cuit || '—'}</TableCell>
              <TableCell className="text-sm">
                {p.telefono && (
                  <p className="flex items-center gap-1.5">
                    <PhoneIcon className="size-3 text-muted-foreground" aria-hidden="true" />
                    <a href={`tel:${p.telefono}`} className="hover:underline">
                      {p.telefono}
                    </a>
                  </p>
                )}
                {p.email && (
                  <p className="flex items-center gap-1.5">
                    <MailIcon className="size-3 text-muted-foreground" aria-hidden="true" />
                    <a href={`mailto:${p.email}`} className="hover:underline">
                      {p.email}
                    </a>
                  </p>
                )}
                {!p.telefono && !p.email && <span className="text-muted-foreground">—</span>}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatearNumero(p.cantidadProductos)}
              </TableCell>
              {esAdmin && (
                <TableCell className="w-24">
                  <RowActions
                    nombre={p.nombre}
                    onEditar={() => onEditar(p)}
                    onEliminar={() => onEliminar(p)}
                  />
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
