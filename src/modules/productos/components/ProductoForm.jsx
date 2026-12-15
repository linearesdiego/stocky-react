import { useState } from 'react'
import { UNIDADES, calcularMargen } from '../utils/producto.rules.js'
import { formatearPorcentaje } from '@/lib/format.js'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { FormField, campoInvalido } from '@/components/common/FormField.jsx'
import { OpcionSelect } from '@/components/common/OpcionSelect.jsx'

const VACIO = {
  codigo: '',
  nombre: '',
  descripcion: '',
  categoriaId: null,
  proveedorId: null,
  unidad: 'u.',
  stockMinimo: '',
  stockInicial: '',
  precioCosto: '',
  precioVenta: '',
}

function aFormulario(producto) {
  if (!producto) return VACIO
  return {
    codigo: producto.codigo,
    nombre: producto.nombre,
    descripcion: producto.descripcion ?? '',
    categoriaId: producto.categoriaId,
    proveedorId: producto.proveedorId,
    unidad: producto.unidad,
    stockMinimo: String(producto.stockMinimo),
    stockInicial: '',
    precioCosto: String(producto.precioCosto),
    precioVenta: String(producto.precioVenta),
  }
}

const aNumero = (texto) => (String(texto).trim() === '' ? NaN : Number(String(texto).replace(',', '.')))
/** Vacío cuenta como 0 (stock mínimo y stock inicial). */
const aNumeroOCero = (texto) => (String(texto).trim() === '' ? 0 : aNumero(texto))
const aId = (v) => (v == null ? null : Number(v))

/** Convierte los textos del formulario a los tipos que espera el dominio. */
export function formularioADatos(f) {
  return {
    codigo: f.codigo,
    nombre: f.nombre,
    descripcion: f.descripcion,
    categoriaId: aId(f.categoriaId),
    proveedorId: aId(f.proveedorId),
    unidad: f.unidad,
    stockMinimo: aNumeroOCero(f.stockMinimo),
    stockInicial: aNumeroOCero(f.stockInicial),
    precioCosto: aNumero(f.precioCosto),
    precioVenta: aNumero(f.precioVenta),
  }
}

/**
 * Formulario de alta / edición de producto (solo los campos; el submit lo maneja el padre).
 */
export function ProductoForm({ id, producto, categorias, proveedores, errores = {}, onSubmit }) {
  const esAlta = !producto
  const [form, setForm] = useState(() => aFormulario(producto))
  const cambiar = (campo) => (valor) =>
    setForm((f) => ({ ...f, [campo]: valor?.target ? valor.target.value : valor }))

  const unidades = UNIDADES.includes(form.unidad) ? UNIDADES : [...UNIDADES, form.unidad]
  const margen = calcularMargen({
    precioCosto: aNumero(form.precioCosto),
    precioVenta: aNumero(form.precioVenta),
  })

  function enviar(e) {
    e.preventDefault()
    onSubmit(formularioADatos(form))
  }

  return (
    <form id={id} onSubmit={enviar} noValidate className="grid gap-4 sm:grid-cols-2">
      <FormField id="codigo" label="Código" error={errores.codigo}>
        <Input
          id="codigo"
          placeholder="Ej: LAB-QUI-0042"
          value={form.codigo}
          onChange={cambiar('codigo')}
          autoFocus
          className="font-mono uppercase"
          {...campoInvalido('codigo', errores.codigo)}
        />
      </FormField>
      <FormField id="nombre" label="Nombre" error={errores.nombre}>
        <Input
          id="nombre"
          placeholder="Ej: Vaso de precipitado 250 ml"
          value={form.nombre}
          onChange={cambiar('nombre')}
          {...campoInvalido('nombre', errores.nombre)}
        />
      </FormField>

      <FormField id="descripcion" label="Descripción (opcional)" className="sm:col-span-2">
        <Textarea
          id="descripcion"
          rows={2}
          placeholder="Detalles, medidas, marca…"
          value={form.descripcion}
          onChange={cambiar('descripcion')}
        />
      </FormField>

      <FormField id="categoria" label="Categoría">
        <OpcionSelect
          id="categoria"
          value={form.categoriaId}
          onChange={cambiar('categoriaId')}
          opciones={categorias.map((c) => ({ value: c.id, label: c.nombre }))}
          vacio="Seleccione categoría"
        />
      </FormField>
      <FormField id="proveedor" label="Proveedor">
        <OpcionSelect
          id="proveedor"
          value={form.proveedorId}
          onChange={cambiar('proveedorId')}
          opciones={proveedores.map((p) => ({ value: p.id, label: p.nombre }))}
          vacio="Seleccione proveedor"
        />
      </FormField>

      <FormField id="unidad" label="Unidad" error={errores.unidad}>
        <OpcionSelect
          id="unidad"
          value={form.unidad}
          onChange={cambiar('unidad')}
          opciones={unidades.map((u) => ({ value: u, label: u }))}
          invalid={!!errores.unidad}
        />
      </FormField>
      <FormField id="stockMinimo" label="Stock mínimo" error={errores.stockMinimo}>
        <Input
          id="stockMinimo"
          type="number"
          min="0"
          step="1"
          inputMode="numeric"
          placeholder="Con esto o menos se marca stock bajo"
          value={form.stockMinimo}
          onChange={cambiar('stockMinimo')}
          {...campoInvalido('stockMinimo', errores.stockMinimo)}
        />
      </FormField>

      <FormField id="precioCosto" label="Precio de costo ($)" error={errores.precioCosto}>
        <Input
          id="precioCosto"
          type="number"
          min="0"
          step="0.01"
          inputMode="decimal"
          placeholder="0,00"
          value={form.precioCosto}
          onChange={cambiar('precioCosto')}
          {...campoInvalido('precioCosto', errores.precioCosto)}
        />
      </FormField>
      <FormField
        id="precioVenta"
        label={
          margen != null && Number.isFinite(margen)
            ? `Precio de venta ($) · margen ${formatearPorcentaje(margen)}`
            : 'Precio de venta ($)'
        }
        error={errores.precioVenta}
      >
        <Input
          id="precioVenta"
          type="number"
          min="0"
          step="0.01"
          inputMode="decimal"
          placeholder="0,00"
          value={form.precioVenta}
          onChange={cambiar('precioVenta')}
          {...campoInvalido('precioVenta', errores.precioVenta)}
        />
      </FormField>

      {esAlta && (
        <FormField
          id="stockInicial"
          label="Stock inicial"
          error={errores.stockInicial}
          className="sm:col-span-2"
        >
          <Input
            id="stockInicial"
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            placeholder="Cuánto hay hoy (queda registrado como ajuste inicial)"
            value={form.stockInicial}
            onChange={cambiar('stockInicial')}
            {...campoInvalido('stockInicial', errores.stockInicial)}
          />
        </FormField>
      )}
    </form>
  )
}
