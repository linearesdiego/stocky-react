import { PackageIcon, PackageXIcon, TriangleAlertIcon } from 'lucide-react'
import { formatearNumero } from '@/lib/format.js'
import { StatCard } from '@/components/common/StatCard.jsx'

/** Las tres tarjetas del stock (las ven el admin y el empleado). */
export function TarjetasStock({ total, stockBajo, sinStock }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <StatCard label="Productos" value={formatearNumero(total)} icon={PackageIcon} />
      <StatCard
        label="Stock bajo"
        value={formatearNumero(stockBajo)}
        icon={TriangleAlertIcon}
        tone="warning"
      />
      <StatCard label="Sin stock" value={formatearNumero(sinStock)} icon={PackageXIcon} tone="danger" />
    </div>
  )
}
