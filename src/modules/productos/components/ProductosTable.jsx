import { calcularMargen } from '../utils/producto.rules.js'
import { formatearMoneda, formatearNumero, formatearPorcentaje } from '@/lib/format.js'
import { ResponsiveTable } from '@/components/common/ResponsiveTable.jsx'
import { EstadoStockBadge } from './EstadoStockBadge.jsx'
import { ProductoAcciones } from './ProductoAcciones.jsx'

function Stock({ producto }) {
  return (
    <>
      <span className="font-medium">{formatearNumero(producto.cantidad)}</span>{' '}
      <span className="text-muted-foreground">{producto.unidad}</span>
      <p className="text-xs text-muted-foreground">mín. {formatearNumero(producto.stockMinimo)}</p>
    </>
  )
}

function PrecioVenta({ producto, esAdmin }) {
  return (
    <>
      {formatearMoneda(producto.precioVenta)}
      {esAdmin && (
        <p className="text-xs text-muted-foreground">
          margen {formatearPorcentaje(calcularMargen(producto))}
        </p>
      )}
    </>
  )
}

export function ProductosTable({ productos, esAdmin, onAccion }) {
  const columnas = [
    {
      id: 'codigo',
      header: 'Código',
      className: 'font-mono text-xs text-muted-foreground',
      cell: (p) => p.codigo,
      card: false, // en la card va debajo del nombre
    },
    {
      id: 'producto',
      header: 'Producto',
      className: 'max-w-64',
      card: 'titulo',
      cell: (p) => (
        <>
          <p className="truncate font-medium">{p.nombre}</p>
          <p className="truncate text-xs text-muted-foreground">
            {[p.categoria, p.proveedor].filter(Boolean).join(' · ') || 'Sin categoría'}
          </p>
        </>
      ),
      cardCell: (p) => (
        <>
          <p className="font-medium">{p.nombre}</p>
          <p className="font-mono text-xs text-muted-foreground">{p.codigo}</p>
          <p className="text-xs text-muted-foreground">
            {[p.categoria, p.proveedor].filter(Boolean).join(' · ') || 'Sin categoría'}
          </p>
        </>
      ),
    },
    {
      id: 'stock',
      header: 'Stock',
      headClassName: 'text-right',
      className: 'text-right tabular-nums',
      cell: (p) => <Stock producto={p} />,
    },
    {
      id: 'estado',
      header: 'Estado',
      cell: (p) => <EstadoStockBadge estado={p.estado} />,
    },
    esAdmin && {
      id: 'costo',
      header: 'Costo',
      headClassName: 'text-right',
      className: 'text-right tabular-nums text-muted-foreground',
      cell: (p) => formatearMoneda(p.precioCosto),
    },
    {
      id: 'venta',
      header: 'Precio venta',
      headClassName: 'text-right',
      className: 'text-right tabular-nums',
      cell: (p) => <PrecioVenta producto={p} esAdmin={esAdmin} />,
    },
    {
      id: 'acciones',
      header: <span className="sr-only">Acciones</span>,
      className: 'w-12 text-right',
      card: 'acciones',
      cell: (p) => <ProductoAcciones producto={p} esAdmin={esAdmin} onAccion={onAccion} />,
    },
  ]

  return <ResponsiveTable items={productos} columns={columnas} label="Productos" />
}
