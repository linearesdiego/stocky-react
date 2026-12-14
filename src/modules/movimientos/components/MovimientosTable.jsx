import { formatearFecha, formatearMoneda } from '@/lib/format.js'
import { nombreVisible } from '@/modules/auth/utils/usuario.rules.js'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'
import { DiferenciaStock } from './DiferenciaStock.jsx'
import { TipoMovimientoBadge } from './TipoMovimientoBadge.jsx'

function MovimientoFila({ movimiento: m }) {
  const total = m.tipo === 'ajuste' || m.precioUnitario == null ? null : m.precioUnitario * m.cantidad
  return (
    <TableRow>
      <TableCell className="text-sm whitespace-nowrap text-muted-foreground">
        {formatearFecha(m.createdAt)}
      </TableCell>
      <TableCell className="max-w-56">
        <p className="truncate font-medium">{m.producto?.nombre ?? 'Producto eliminado'}</p>
        <p className="font-mono text-xs text-muted-foreground">{m.producto?.codigo}</p>
      </TableCell>
      <TableCell>
        <TipoMovimientoBadge tipo={m.tipo} motivo={m.motivo} />
      </TableCell>
      <TableCell className="text-right">
        <DiferenciaStock valor={m.diferencia} unidad={m.producto?.unidad} />
      </TableCell>
      <TableCell className="text-right tabular-nums">
        {total == null ? '—' : formatearMoneda(total)}
        {total != null && (
          <p className="text-xs text-muted-foreground">{formatearMoneda(m.precioUnitario)} c/u</p>
        )}
      </TableCell>
      <TableCell className="max-w-40 truncate text-sm">
        {m.usuario ? nombreVisible(m.usuario) : '—'}
      </TableCell>
      <TableCell className="max-w-56 truncate text-sm text-muted-foreground" title={m.nota ?? undefined}>
        {m.nota ?? ''}
      </TableCell>
    </TableRow>
  )
}

export function MovimientosTable({ movimientos }) {
  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Fecha</TableHead>
            <TableHead>Producto</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead className="text-right">Stock</TableHead>
            <TableHead className="text-right">Importe</TableHead>
            <TableHead>Registró</TableHead>
            <TableHead>Nota</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {movimientos.map((m) => (
            <MovimientoFila key={m.id} movimiento={m} />
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
