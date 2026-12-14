import { useMemo } from 'react'
import { BanknoteIcon, PackageIcon, PackageXIcon, TriangleAlertIcon } from 'lucide-react'
import { resumirInventario } from '../utils/producto.rules.js'
import { formatearMoneda, formatearNumero } from '@/lib/format.js'
import { StatCard } from '@/components/common/StatCard.jsx'

export function InventarioResumen({ productos, mostrarValor }) {
  const resumen = useMemo(() => resumirInventario(productos), [productos])
  return (
    <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Productos" value={formatearNumero(resumen.total)} icon={PackageIcon} />
      <StatCard
        label="Stock bajo"
        value={formatearNumero(resumen.stockBajo)}
        icon={TriangleAlertIcon}
        tone="warning"
      />
      <StatCard
        label="Sin stock"
        value={formatearNumero(resumen.sinStock)}
        icon={PackageXIcon}
        tone="danger"
      />
      {mostrarValor ? (
        <StatCard
          label="Inventario a costo"
          value={formatearMoneda(resumen.valorCosto)}
          hint={`A precio de venta: ${formatearMoneda(resumen.valorVenta)}`}
          icon={BanknoteIcon}
          tone="success"
        />
      ) : (
        <StatCard
          label="Inventario a precio de venta"
          value={formatearMoneda(resumen.valorVenta)}
          icon={BanknoteIcon}
          tone="success"
        />
      )}
    </div>
  )
}
