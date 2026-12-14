import { useState } from 'react'
import { DownloadIcon, PrinterIcon } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Spinner } from '@/components/common/Spinner.jsx'
import { ultimosDias } from '../utils/rango.js'

const ATAJOS = [7, 30, 90]

/** Período del reporte + descargas CSV + imprimir. Al imprimir no se ve (print:hidden). */
export function FiltroReporte({ desde, hasta, onCambiar, onDescargarVentas, onDescargarStock }) {
  const [form, setForm] = useState({ desde, hasta })
  const [descargando, setDescargando] = useState(null)

  // si el período cambia desde afuera (atajos, URL), el formulario lo sigue
  const [anterior, setAnterior] = useState({ desde, hasta })
  if (anterior.desde !== desde || anterior.hasta !== hasta) {
    setAnterior({ desde, hasta })
    setForm({ desde, hasta })
  }

  async function descargar(cual, accion) {
    setDescargando(cual)
    try {
      await accion()
    } finally {
      setDescargando(null)
    }
  }

  return (
    <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl border bg-card p-4 print:hidden">
      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          onCambiar(form)
        }}
      >
        <div className="grid gap-1.5">
          <Label htmlFor="reporte-desde">Desde</Label>
          <Input
            id="reporte-desde"
            type="date"
            value={form.desde}
            max={form.hasta}
            onChange={(e) => setForm((f) => ({ ...f, desde: e.target.value }))}
            className="w-40"
          />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="reporte-hasta">Hasta</Label>
          <Input
            id="reporte-hasta"
            type="date"
            value={form.hasta}
            min={form.desde}
            onChange={(e) => setForm((f) => ({ ...f, hasta: e.target.value }))}
            className="w-40"
          />
        </div>
        <Button type="submit" variant="secondary">
          Aplicar
        </Button>
        <div className="flex gap-1">
          {ATAJOS.map((dias) => (
            <Button
              key={dias}
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onCambiar(ultimosDias(dias))}
            >
              {dias} días
            </Button>
          ))}
        </div>
      </form>

      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => descargar('ventas', onDescargarVentas)}
          disabled={!!descargando}
        >
          {descargando === 'ventas' ? <Spinner /> : <DownloadIcon />} Ventas CSV
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => descargar('stock', onDescargarStock)}
          disabled={!!descargando}
        >
          {descargando === 'stock' ? <Spinner /> : <DownloadIcon />} Stock CSV
        </Button>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <PrinterIcon /> Imprimir / PDF
        </Button>
      </div>
    </div>
  )
}
