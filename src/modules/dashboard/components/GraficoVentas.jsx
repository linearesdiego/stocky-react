import { useState } from 'react'
import { cn } from 'cn'
import { formatearMoneda } from '@/lib/format.js'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { fechaCorta } from '../utils/rango.js'

/** Barras por día hechas con divs; al pasar el mouse (o con el teclado) muestra el detalle. */
export function GraficoVentas({ ventasPorDia, dias }) {
  const [activo, setActivo] = useState(null)
  const maximo = Math.max(1, ...ventasPorDia.map((d) => d.total))
  const medio = ventasPorDia[Math.floor(ventasPorDia.length / 2)]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ventas por día</CardTitle>
        <CardDescription>Pesos vendidos por día en el período ({dias} días).</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-2 h-5 text-sm text-muted-foreground tabular-nums" aria-live="polite">
          {activo !== null ? (
            <>
              {fechaCorta(ventasPorDia[activo].dia)}:{' '}
              <span className="font-medium text-foreground">
                {formatearMoneda(ventasPorDia[activo].total)}
              </span>
            </>
          ) : (
            'Pasá el mouse o tocá una barra para ver el detalle.'
          )}
        </p>

        <div className="flex h-40 items-end gap-0.5 border-b" role="group" aria-label="Ventas por día">
          {ventasPorDia.map((d, i) => (
            <button
              key={d.dia}
              type="button"
              className="flex h-full flex-1 items-end"
              aria-label={`${fechaCorta(d.dia)}: ${formatearMoneda(d.total)}`}
              onMouseEnter={() => setActivo(i)}
              onMouseLeave={() => setActivo(null)}
              onFocus={() => setActivo(i)}
              onBlur={() => setActivo(null)}
            >
              <span
                className={cn(
                  'block w-full rounded-t bg-primary transition-opacity',
                  activo !== null && activo !== i && 'opacity-40',
                )}
                style={{ height: `${d.total > 0 ? Math.max(2, (d.total / maximo) * 100) : 0}%` }}
              />
            </button>
          ))}
        </div>

        <div className="mt-1 flex justify-between text-xs text-muted-foreground tabular-nums">
          <span>{fechaCorta(ventasPorDia[0].dia)}</span>
          <span>{fechaCorta(medio.dia)}</span>
          <span>{fechaCorta(ventasPorDia.at(-1).dia)}</span>
        </div>
      </CardContent>
    </Card>
  )
}
