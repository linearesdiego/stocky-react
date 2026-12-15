import { formatearFecha, formatearMoneda } from '@/lib/format.js'
import { nombreVisible } from '@/modules/auth/utils/usuario.rules.js'
import { ResponsiveTable } from '@/components/common/ResponsiveTable.jsx'
import { DiferenciaStock } from './DiferenciaStock.jsx'
import { TipoMovimientoBadge } from './TipoMovimientoBadge.jsx'

const calcularTotal = (m) =>
  m.tipo === 'ajuste' || m.precioUnitario == null ? null : m.precioUnitario * m.cantidad

function Importe({ movimiento: m }) {
  const total = calcularTotal(m)
  if (total == null) return '—'
  return (
    <>
      {formatearMoneda(total)}
      <p className="text-xs text-muted-foreground">{formatearMoneda(m.precioUnitario)} c/u</p>
    </>
  )
}

const columnas = [
  {
    id: 'fecha',
    header: 'Fecha',
    className: 'text-sm whitespace-nowrap text-muted-foreground',
    cell: (m) => formatearFecha(m.createdAt),
  },
  {
    id: 'producto',
    header: 'Producto',
    className: 'max-w-56',
    card: 'titulo',
    cell: (m) => (
      <>
        <p className="truncate font-medium">{m.producto?.nombre ?? 'Producto eliminado'}</p>
        <p className="font-mono text-xs text-muted-foreground">{m.producto?.codigo}</p>
      </>
    ),
  },
  {
    id: 'tipo',
    header: 'Tipo',
    cell: (m) => <TipoMovimientoBadge tipo={m.tipo} motivo={m.motivo} />,
  },
  {
    id: 'stock',
    header: 'Stock',
    headClassName: 'text-right',
    className: 'text-right',
    cell: (m) => <DiferenciaStock valor={m.diferencia} unidad={m.producto?.unidad} />,
  },
  {
    id: 'importe',
    header: 'Importe',
    headClassName: 'text-right',
    className: 'text-right tabular-nums',
    cell: (m) => <Importe movimiento={m} />,
  },
  {
    id: 'usuario',
    header: 'Registró',
    className: 'max-w-40 truncate text-sm',
    cell: (m) => (m.usuario ? nombreVisible(m.usuario) : '—'),
  },
  {
    id: 'nota',
    header: 'Nota',
    className: 'max-w-56 truncate text-sm text-muted-foreground',
    card: 'ancho',
    cell: (m) => <span title={m.nota ?? undefined}>{m.nota ?? ''}</span>,
    cardCell: (m) => <span className="text-muted-foreground">{m.nota || '—'}</span>,
  },
]

export function MovimientosTable({ movimientos }) {
  // 7 columnas: en tablets todavía no entran, así que las cards se usan hasta lg
  return <ResponsiveTable items={movimientos} columns={columnas} breakpoint="lg" label="Movimientos" />
}
