import { useState } from 'react'
import { ArrowRightIcon } from 'lucide-react'
import {
  MOTIVOS_SELECCIONABLES,
  MOTIVO_AJUSTE_LABEL,
  TIPOS_MOVIMIENTO,
  TIPO_MOVIMIENTO_LABEL,
  calcularStockResultante,
  esConteo,
  puedeRegistrarMovimiento,
} from '../utils/movimiento.rules.js'
import { formatearMoneda, formatearNumero } from '@/lib/format.js'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { FormField, campoInvalido } from '@/components/common/FormField.jsx'
import { OpcionSelect } from '@/components/common/OpcionSelect.jsx'
import { SegmentedFilter } from '@/components/common/SegmentedFilter.jsx'

const aEntero = (t) => (String(t).trim() === '' ? NaN : Number(t))
const aPrecio = (t) => (String(t).trim() === '' ? null : Number(String(t).replace(',', '.')))

/**
 * Formulario de venta / compra / ajuste. Muestra cómo queda el stock antes de confirmar.
 */
export function MovimientoForm({ id, producto, productos, tipoInicial = 'venta', errores = {}, onSubmit }) {
  const { usuario } = useAuth()
  const [form, setForm] = useState({
    productoId: producto?.id ?? null,
    tipo: tipoInicial,
    motivo: 'rotura',
    cantidad: '',
    precioUnitario: '',
    nota: '',
  })
  const cambiar = (campo) => (valor) =>
    setForm((f) => ({ ...f, [campo]: valor?.target ? valor.target.value : valor }))

  const seleccionado = producto ?? productos.find((p) => String(p.id) === String(form.productoId))
  const datos = { ...form, cantidad: aEntero(form.cantidad) }
  const conteo = esConteo(datos)
  const esAjuste = form.tipo === TIPOS_MOVIMIENTO.AJUSTE
  const precioSugerido = form.tipo === 'venta' ? seleccionado?.precioVenta : seleccionado?.precioCosto
  const resultante =
    seleccionado && Number.isInteger(datos.cantidad)
      ? calcularStockResultante(seleccionado.cantidad, datos)
      : null

  const tipos = Object.values(TIPOS_MOVIMIENTO).filter((t) => puedeRegistrarMovimiento(usuario, t))

  function enviar(e) {
    e.preventDefault()
    onSubmit(
      {
        productoId: seleccionado?.id ?? null,
        tipo: form.tipo,
        motivo: esAjuste ? form.motivo : null,
        cantidad: aEntero(form.cantidad),
        precioUnitario: esAjuste ? null : aPrecio(form.precioUnitario),
        nota: form.nota,
      },
      { stockActual: seleccionado?.cantidad },
    )
  }

  return (
    <form id={id} onSubmit={enviar} noValidate className="grid gap-4">
      {!producto && (
        <FormField id="productoId" label="Producto" error={errores.productoId}>
          <OpcionSelect
            id="productoId"
            value={form.productoId}
            onChange={cambiar('productoId')}
            opciones={productos.map((p) => ({ value: p.id, label: `${p.codigo} · ${p.nombre}` }))}
            placeholder="Elegí un producto"
            invalid={!!errores.productoId}
          />
        </FormField>
      )}

      {tipos.length > 1 && (
        <SegmentedFilter
          label="Tipo de movimiento"
          value={form.tipo}
          onChange={cambiar('tipo')}
          opciones={tipos.map((t) => ({ value: t, label: TIPO_MOVIMIENTO_LABEL[t] }))}
        />
      )}

      {esAjuste && (
        <FormField id="motivo" label="Motivo" error={errores.motivo}>
          <OpcionSelect
            id="motivo"
            value={form.motivo}
            onChange={cambiar('motivo')}
            opciones={MOTIVOS_SELECCIONABLES.map((m) => ({ value: m, label: MOTIVO_AJUSTE_LABEL[m] }))}
          />
        </FormField>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="cantidad" label={conteo ? 'Stock contado' : 'Cantidad'} error={errores.cantidad}>
          <Input
            id="cantidad"
            type="number"
            min={conteo ? 0 : 1}
            step="1"
            inputMode="numeric"
            placeholder={conteo ? 'Lo que hay de verdad en el depósito' : 'Cuántas unidades'}
            value={form.cantidad}
            onChange={cambiar('cantidad')}
            autoFocus
            {...campoInvalido('cantidad', errores.cantidad)}
          />
        </FormField>
        {!esAjuste && (
          <FormField id="precioUnitario" label="Precio unitario ($)" error={errores.precioUnitario}>
            <Input
              id="precioUnitario"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              placeholder={
                precioSugerido != null
                  ? `Vacío = precio del producto (${formatearMoneda(precioSugerido)})`
                  : 'Vacío = precio del producto'
              }
              value={form.precioUnitario}
              onChange={cambiar('precioUnitario')}
              {...campoInvalido('precioUnitario', errores.precioUnitario)}
            />
          </FormField>
        )}
      </div>

      <FormField id="nota" label="Nota (opcional)">
        <Textarea
          id="nota"
          rows={2}
          placeholder="Ej: venta al laboratorio de Química"
          value={form.nota}
          onChange={cambiar('nota')}
        />
      </FormField>

      {seleccionado && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted px-4 py-3 text-sm">
          <span className="flex items-center gap-2">
            Stock: <strong>{formatearNumero(seleccionado.cantidad)}</strong>
            <ArrowRightIcon className="size-4 text-muted-foreground" aria-hidden="true" />
            <strong className={resultante != null && resultante < 0 ? 'text-destructive' : undefined}>
              {resultante == null ? '—' : formatearNumero(resultante)}
            </strong>
            <span className="text-muted-foreground">{seleccionado.unidad}</span>
          </span>
          {!esAjuste && Number.isInteger(datos.cantidad) && datos.cantidad > 0 && (
            <span>
              Total:{' '}
              <strong>
                {formatearMoneda((aPrecio(form.precioUnitario) ?? precioSugerido ?? 0) * datos.cantidad)}
              </strong>
            </span>
          )}
        </div>
      )}
    </form>
  )
}
