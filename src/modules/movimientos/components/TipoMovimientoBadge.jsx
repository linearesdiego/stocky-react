import { cn } from 'cn'
import { MOTIVO_AJUSTE_LABEL, TIPO_MOVIMIENTO_LABEL } from '../utils/movimiento.rules.js'
import { Badge } from '@/components/ui/badge.jsx'

const ESTILOS = {
  venta: 'bg-accent text-accent-foreground',
  compra: 'bg-success-soft text-success',
  ajuste: 'bg-secondary text-secondary-foreground',
}

export function TipoMovimientoBadge({ tipo, motivo }) {
  return (
    <div className="flex flex-col items-start gap-1">
      <Badge variant="outline" className={cn('border-transparent', ESTILOS[tipo])}>
        {TIPO_MOVIMIENTO_LABEL[tipo] ?? tipo}
      </Badge>
      {motivo && (
        <span className="text-xs text-muted-foreground">{MOTIVO_AJUSTE_LABEL[motivo] ?? motivo}</span>
      )}
    </div>
  )
}
