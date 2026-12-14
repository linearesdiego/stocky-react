import { FiltroReporte } from './FiltroReporte.jsx'
import { TarjetasStock } from './TarjetasStock.jsx'
import { TarjetasVentas } from './TarjetasVentas.jsx'
import { GraficoVentas } from './GraficoVentas.jsx'
import { MasVendidos } from './MasVendidos.jsx'
import { ListaStockBajo } from './ListaStockBajo.jsx'
import { fechaLegible } from '../utils/rango.js'

/** Lo mismo que el empleado, más el reporte de ventas del período. */
export function DashboardAdmin({ datos, onCambiarRango, onDescargarVentas, onDescargarStock }) {
  const { reporte } = datos
  return (
    <div className="grid gap-6">
      <FiltroReporte
        desde={reporte.desde}
        hasta={reporte.hasta}
        onCambiar={onCambiarRango}
        onDescargarVentas={onDescargarVentas}
        onDescargarStock={onDescargarStock}
      />
      {/* solo se ve al imprimir: de qué período es el reporte */}
      <p className="hidden text-sm print:block">
        Reporte del {fechaLegible(reporte.desde)} al {fechaLegible(reporte.hasta)}
      </p>
      <TarjetasStock total={datos.total} stockBajo={datos.stockBajo} sinStock={datos.sinStock} />
      <TarjetasVentas {...reporte} />
      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <GraficoVentas ventasPorDia={reporte.ventasPorDia} dias={reporte.dias} />
        </div>
        <MasVendidos productos={reporte.topProductos} dias={reporte.dias} />
      </div>
      <ListaStockBajo productos={datos.productosStockBajo} />
    </div>
  )
}
