import { cn } from 'cn'
import { ESTADO_STOCK, ESTADO_STOCK_LABEL } from '../utils/producto.rules.js'
import { Badge } from '@/components/ui/badge.jsx'

const ESTILOS = {
  [ESTADO_STOCK.EN_STOCK]: 'bg-success-soft text-success',
  [ESTADO_STOCK.STOCK_BAJO]: 'bg-warning-soft text-warning',
  [ESTADO_STOCK.SIN_STOCK]: 'bg-danger-soft text-destructive',
}

export function EstadoStockBadge({ estado }) {
  return (
    <Badge variant="outline" className={cn('border-transparent', ESTILOS[estado])}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {ESTADO_STOCK_LABEL[estado]}
    </Badge>
  )
}
