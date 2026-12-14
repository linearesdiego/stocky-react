import { calcularMargen } from '../utils/producto.rules.js'
import { formatearMoneda, formatearNumero, formatearPorcentaje } from '@/lib/format.js'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'
import { EstadoStockBadge } from './EstadoStockBadge.jsx'
import { ProductoAcciones } from './ProductoAcciones.jsx'

function ProductoFila({ producto, esAdmin, onAccion }) {
  const margen = calcularMargen(producto)
  return (
    <TableRow>
      <TableCell className="font-mono text-xs text-muted-foreground">{producto.codigo}</TableCell>
      <TableCell className="max-w-64">
        <p className="truncate font-medium">{producto.nombre}</p>
        <p className="truncate text-xs text-muted-foreground">
          {[producto.categoria, producto.proveedor].filter(Boolean).join(' · ') || 'Sin categoría'}
        </p>
      </TableCell>
      <TableCell className="text-right tabular-nums">
        <span className="font-medium">{formatearNumero(producto.cantidad)}</span>{' '}
        <span className="text-muted-foreground">{producto.unidad}</span>
        <p className="text-xs text-muted-foreground">mín. {formatearNumero(producto.stockMinimo)}</p>
      </TableCell>
      <TableCell>
        <EstadoStockBadge estado={producto.estado} />
      </TableCell>
      {esAdmin && (
        <TableCell className="text-right tabular-nums text-muted-foreground">
          {formatearMoneda(producto.precioCosto)}
        </TableCell>
      )}
      <TableCell className="text-right tabular-nums">
        {formatearMoneda(producto.precioVenta)}
        {esAdmin && <p className="text-xs text-muted-foreground">margen {formatearPorcentaje(margen)}</p>}
      </TableCell>
      <TableCell className="w-12 text-right">
        <ProductoAcciones producto={producto} esAdmin={esAdmin} onAccion={onAccion} />
      </TableCell>
    </TableRow>
  )
}

export function ProductosTable({ productos, esAdmin, onAccion }) {
  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Código</TableHead>
            <TableHead>Producto</TableHead>
            <TableHead className="text-right">Stock</TableHead>
            <TableHead>Estado</TableHead>
            {esAdmin && <TableHead className="text-right">Costo</TableHead>}
            <TableHead className="text-right">Precio venta</TableHead>
            <TableHead>
              <span className="sr-only">Acciones</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {productos.map((p) => (
            <ProductoFila key={p.id} producto={p} esAdmin={esAdmin} onAccion={onAccion} />
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
