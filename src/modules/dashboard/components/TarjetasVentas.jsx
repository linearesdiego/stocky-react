import { formatearMoneda, formatearNumero } from '@/lib/format.js'
import { Card, CardContent } from '@/components/ui/card.jsx'

/** Los números de plata del período (solo admin). */
export function TarjetasVentas({ totalVendido, ganancia, cantidadVentas, valorCosto, valorVenta, dias }) {
  const tarjetas = [
    {
      titulo: 'Vendido en el período',
      valor: formatearMoneda(totalVendido),
      detalle: `${formatearNumero(cantidadVentas)} ventas en ${dias} días`,
    },
    { titulo: 'Ganancia en el período', valor: formatearMoneda(ganancia), detalle: 'Venta menos costo' },
    {
      titulo: 'Inventario a costo',
      valor: formatearMoneda(valorCosto),
      detalle: 'Lo que costó el stock actual',
    },
    { titulo: 'Inventario a venta', valor: formatearMoneda(valorVenta), detalle: 'Si se vendiera todo' },
  ]
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {tarjetas.map((t) => (
        <Card key={t.titulo} className="gap-1 py-4">
          <CardContent className="px-5">
            <p className="text-sm text-muted-foreground">{t.titulo}</p>
            <p className="mt-1 font-display text-2xl font-semibold tabular-nums">{t.valor}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t.detalle}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
