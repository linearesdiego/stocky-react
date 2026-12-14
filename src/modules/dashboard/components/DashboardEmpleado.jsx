import { TarjetasStock } from './TarjetasStock.jsx'
import { ListaStockBajo } from './ListaStockBajo.jsx'

/** El empleado ve los números del stock y la lista de stock bajo (no ve plata). */
export function DashboardEmpleado({ datos }) {
  return (
    <div className="grid gap-6">
      <TarjetasStock total={datos.total} stockBajo={datos.stockBajo} sinStock={datos.sinStock} />
      <ListaStockBajo productos={datos.productosStockBajo} />
    </div>
  )
}
