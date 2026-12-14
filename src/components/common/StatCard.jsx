import { cn } from 'cn'
import { Card, CardContent } from '@/components/ui/card.jsx'

const TONOS = {
  default: 'bg-accent text-accent-foreground',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  danger: 'bg-danger-soft text-destructive',
}

export function StatCard({ label, value, hint, icon: Icono, tone = 'default' }) {
  return (
    <Card className="gap-0 py-4">
      <CardContent className="flex items-center gap-3 px-4">
        {Icono && (
          <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', TONOS[tone])}>
            <Icono className="size-5" aria-hidden="true" />
          </span>
        )}
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="truncate font-display text-2xl font-bold">{value}</p>
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        </div>
      </CardContent>
    </Card>
  )
}
