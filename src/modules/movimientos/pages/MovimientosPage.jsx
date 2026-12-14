import { useMemo, useState } from 'react'
import {
  ArrowLeftRightIcon,
  PackageMinusIcon,
  ShoppingCartIcon,
  SlidersHorizontalIcon,
  TruckIcon,
} from 'lucide-react'
import { TIPOS_MOVIMIENTO, TIPO_MOVIMIENTO_LABEL } from '../utils/movimiento.rules.js'
import { formatearMoneda, formatearNumero } from '@/lib/format.js'
import { paginar } from '@/lib/paginacion.js'
import { useParametrosUrl } from '@/hooks/useParametrosUrl.js'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { useMovimientos } from '../hooks/useMovimientos.js'
import { useProductos } from '@/modules/productos/hooks/useProductos.js'
import { Button } from '@/components/ui/button.jsx'
import { PageHeader } from '@/components/common/PageHeader.jsx'
import { AsyncContent } from '@/components/common/AsyncContent.jsx'
import { EmptyState } from '@/components/common/EmptyState.jsx'
import { OpcionSelect } from '@/components/common/OpcionSelect.jsx'
import { SegmentedFilter } from '@/components/common/SegmentedFilter.jsx'
import { StatCard } from '@/components/common/StatCard.jsx'
import { Paginacion } from '@/components/common/Paginacion.jsx'
import { MovimientosTable } from '../components/MovimientosTable.jsx'
import { MovimientoFormDialog } from '../components/MovimientoFormDialog.jsx'

const POR_PAGINA = 10

const OPCIONES_TIPO = [
  { value: 'todos', label: 'Todos' },
  ...Object.values(TIPOS_MOVIMIENTO).map((t) => ({ value: t, label: TIPO_MOVIMIENTO_LABEL[t] + 's' })),
]

function totalPorTipo(movimientos, tipo) {
  return movimientos
    .filter((m) => m.tipo === tipo)
    .reduce(
      (acc, m) => ({
        unidades: acc.unidades + m.cantidad,
        importe: acc.importe + (m.precioUnitario ?? 0) * m.cantidad,
      }),
      {
        unidades: 0,
        importe: 0,
      },
    )
}

export function MovimientosPage() {
  const { esAdmin } = useAuth()
  const { leer, cambiar, pagina } = useParametrosUrl()
  const productoId = leer('producto') ? Number(leer('producto')) : undefined
  const tipo = Object.values(TIPOS_MOVIMIENTO).includes(leer('tipo')) ? leer('tipo') : 'todos'
  const [registrando, setRegistrando] = useState(null) // 'venta' | 'compra' | 'ajuste'

  const { movimientos, cargando, error, recargar } = useMovimientos({
    productoId,
    tipo: tipo === 'todos' ? undefined : tipo,
  })
  const { productos, recargar: recargarProductos } = useProductos()

  const ventas = useMemo(() => totalPorTipo(movimientos, 'venta'), [movimientos])
  const compras = useMemo(() => totalPorTipo(movimientos, 'compra'), [movimientos])
  const pag = paginar(movimientos, pagina, POR_PAGINA)

  return (
    <>
      <PageHeader
        title="Ventas y compras"
        description="Cada movimiento actualiza el stock solo. Es la única forma de cambiarlo."
        actions={
          <>
            {esAdmin && (
              <>
                <Button
                  variant="outline"
                  onClick={() => setRegistrando('ajuste')}
                  disabled={!productos.length}
                >
                  <SlidersHorizontalIcon /> Ajustar stock
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setRegistrando('compra')}
                  disabled={!productos.length}
                >
                  <TruckIcon /> Registrar compra
                </Button>
              </>
            )}
            <Button onClick={() => setRegistrando('venta')} disabled={!productos.length}>
              <PackageMinusIcon /> Registrar venta
            </Button>
          </>
        }
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        <StatCard
          label="Ventas en la lista"
          value={formatearMoneda(ventas.importe)}
          hint={`${formatearNumero(ventas.unidades)} unidades`}
          icon={ShoppingCartIcon}
        />
        <StatCard
          label="Compras en la lista"
          value={formatearMoneda(compras.importe)}
          hint={`${formatearNumero(compras.unidades)} unidades`}
          icon={TruckIcon}
          tone="success"
        />
      </div>

      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="lg:w-80">
          <OpcionSelect
            id="filtro-producto"
            value={productoId}
            onChange={(id) => cambiar({ producto: id })}
            opciones={productos.map((p) => ({ value: p.id, label: `${p.codigo} · ${p.nombre}` }))}
            vacio="Todos los productos"
          />
        </div>
        <SegmentedFilter
          value={tipo}
          onChange={(t) => cambiar({ tipo: t === 'todos' ? null : t })}
          opciones={OPCIONES_TIPO}
          label="Filtrar por tipo"
        />
      </div>

      <AsyncContent
        cargando={cargando}
        error={error}
        onRetry={recargar}
        vacio={!movimientos.length}
        empty={
          <EmptyState
            icon={ArrowLeftRightIcon}
            title="Todavía no hay movimientos"
            description={`Registrá una venta${esAdmin ? ' o una compra' : ''} y va a aparecer acá.`}
          />
        }
      >
        <MovimientosTable movimientos={pag.items} />
        <Paginacion
          pagina={pag.pagina}
          totalPaginas={pag.totalPaginas}
          onCambiar={(n) => cambiar({ pagina: n })}
        />
      </AsyncContent>

      <MovimientoFormDialog
        open={registrando !== null}
        onOpenChange={(abierto) => !abierto && setRegistrando(null)}
        producto={productoId ? productos.find((p) => p.id === productoId) : undefined}
        productos={productos}
        tipoInicial={registrando ?? 'venta'}
        onRegistrado={() => {
          recargar()
          recargarProductos()
        }}
      />
    </>
  )
}
