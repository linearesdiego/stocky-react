import { Link } from 'react-router'
import { formatearNumero } from '@/lib/format.js'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card.jsx'
import { EstadoStockBadge } from '@/modules/productos/components/EstadoStockBadge.jsx'
import { calcularEstadoStock } from '@/modules/productos/utils/producto.rules.js'

/** Productos en el stock mínimo o por debajo (los más urgentes primero). */
export function ListaStockBajo({ productos }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Productos con stock bajo</CardTitle>
        <CardDescription>Los que están en el mínimo o por debajo.</CardDescription>
      </CardHeader>
      <CardContent>
        {productos.length ? (
          <ul className="divide-y divide-border">
            {productos.map((p) => (
              <li
                key={p.id}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="w-full min-w-0 sm:w-auto">
                  <p className="truncate font-medium">{p.nombre}</p>
                  <p className="font-mono text-xs text-muted-foreground">{p.codigo}</p>
                </div>
                <div className="flex w-full shrink-0 items-center justify-between gap-3 sm:w-auto sm:justify-start">
                  <span className="text-sm text-muted-foreground tabular-nums">
                    {formatearNumero(p.cantidad)} {p.unidad} · mín. {formatearNumero(p.stockMinimo)}
                  </span>
                  <EstadoStockBadge estado={calcularEstadoStock(p)} />
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-6 text-center text-sm text-muted-foreground">
            Todo el stock está bien. No hay productos por debajo del mínimo.
          </p>
        )}
      </CardContent>
      <CardFooter className="print:hidden">
        <Link to="/productos" className="text-sm text-primary hover:underline">
          Ver todos los productos
        </Link>
      </CardFooter>
    </Card>
  )
}
