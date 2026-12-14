import { Link } from 'react-router'
import { TrendingUpIcon } from 'lucide-react'
import { formatearMoneda, formatearNumero } from '@/lib/format.js'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card.jsx'

/** Ranking de los 5 productos con más unidades vendidas en el período. */
export function MasVendidos({ productos, dias }) {
  const maximo = Math.max(1, ...productos.map((p) => p.unidades))
  const [primero] = productos

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUpIcon className="size-4 text-primary" aria-hidden="true" />
          Más vendidos
        </CardTitle>
        <CardDescription>Unidades vendidas en el período ({dias} días).</CardDescription>
      </CardHeader>
      <CardContent>
        {primero ? (
          <>
            <div className="mb-4">
              <p className="text-lg font-semibold">{primero.nombre}</p>
              <p className="text-sm text-muted-foreground">
                {formatearNumero(primero.unidades)} {primero.unidad} · {formatearMoneda(primero.total)}
              </p>
            </div>
            <ul className="grid gap-3">
              {productos.map((p) => (
                <li key={p.codigo + p.nombre}>
                  <div className="mb-1 flex justify-between gap-2 text-sm">
                    <span className="truncate">{p.nombre}</span>
                    <span className="shrink-0 text-muted-foreground tabular-nums">
                      {formatearNumero(p.unidades)}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${(p.unidades / maximo) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">Todavía no hay ventas en este período.</p>
        )}
      </CardContent>
      <CardFooter className="print:hidden">
        <Link to="/movimientos?tipo=venta" className="text-sm text-primary hover:underline">
          Ver todas las ventas
        </Link>
      </CardFooter>
    </Card>
  )
}
