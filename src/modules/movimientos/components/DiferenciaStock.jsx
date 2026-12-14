import { cn } from 'cn'
import { formatearNumero } from '@/lib/format.js'

/** +10 en verde, -3 en rojo, 0 en gris. */
export function DiferenciaStock({ valor, unidad }) {
  const signo = valor > 0 ? '+' : ''
  return (
    <span
      className={cn(
        'font-medium tabular-nums',
        valor > 0 && 'text-success',
        valor < 0 && 'text-destructive',
        valor === 0 && 'text-muted-foreground',
      )}
    >
      {signo}
      {formatearNumero(valor)}
      {unidad && <span className="ml-1 font-normal text-muted-foreground">{unidad}</span>}
    </span>
  )
}
