import { formatearNumero } from '@/lib/format.js'
import { RowActions } from '@/components/common/RowActions.jsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'

export function CategoriasTable({ categorias, esAdmin, onEditar, onEliminar }) {
  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Categoría</TableHead>
            <TableHead>Descripción</TableHead>
            <TableHead className="text-right">Productos</TableHead>
            {esAdmin && (
              <TableHead>
                <span className="sr-only">Acciones</span>
              </TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {categorias.map((c) => (
            <TableRow key={c.id}>
              <TableCell className="font-medium">{c.nombre}</TableCell>
              <TableCell className="max-w-md truncate text-muted-foreground">
                {c.descripcion || '—'}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatearNumero(c.cantidadProductos)}
              </TableCell>
              {esAdmin && (
                <TableCell className="w-24">
                  <RowActions
                    nombre={c.nombre}
                    onEditar={() => onEditar(c)}
                    onEliminar={() => onEliminar(c)}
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
