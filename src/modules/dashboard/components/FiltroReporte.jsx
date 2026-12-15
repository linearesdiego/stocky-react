import { useState } from 'react'
import { DownloadIcon } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Spinner } from '@/components/common/Spinner.jsx'
import { ultimosDias } from '../utils/rango.js'

const ATAJOS = [7, 30, 90]

/** Período del reporte + descargas CSV. */
export function FiltroReporte({ desde, hasta, onCambiar, onDescargarVentas, onDescargarStock }) {
  const [form, setForm] = useState({ desde, hasta })
  const [descargando, setDescargando] = useState(null)

  // si el período cambia desde afuera (atajos, URL), el formulario lo sigue
  const [anterior, setAnterior] = useState({ desde, hasta })
  if (anterior.desde !== desde || anterior.hasta !== hasta) {
    setAnterior({ desde, hasta })
    setForm({ desde, hasta })
  }

  const sinCambios = form.desde === desde && form.hasta === hasta
  const atajoActivo = ATAJOS.find((dias) => {
    const rango = ultimosDias(dias)
    return rango.desde === desde && rango.hasta === hasta
  })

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
        className="flex w-full flex-wrap items-end gap-3 sm:w-auto"
        onSubmit={(e) => {
          e.preventDefault()
          onCambiar(form)
        }}
      >
        <div className="grid min-w-32 flex-1 gap-1.5 sm:flex-none">
          <Label htmlFor="reporte-desde">Desde</Label>
          <Input
            id="reporte-desde"
            type="date"
            value={form.desde}
            max={form.hasta}
            onChange={(e) => setForm((f) => ({ ...f, desde: e.target.value }))}
            className="w-full sm:w-40"
          />
        </div>
        <div className="grid min-w-32 flex-1 gap-1.5 sm:flex-none">
          <Label htmlFor="reporte-hasta">Hasta</Label>
          <Input
            id="reporte-hasta"
            type="date"
            value={form.hasta}
            min={form.desde}
            onChange={(e) => setForm((f) => ({ ...f, hasta: e.target.value }))}
            className="w-full sm:w-40"
          />
        </div>
        <Button
          type="submit"
          className="w-full sm:w-auto"
          disabled={sinCambios || !form.desde || !form.hasta}
        >
          Aplicar
        </Button>
        <div className="flex w-full justify-between gap-1 sm:w-auto">
          {ATAJOS.map((dias) => (
            <Button
              key={dias}
              type="button"
              variant={atajoActivo === dias ? 'secondary' : 'ghost'}
              size="sm"
              aria-pressed={atajoActivo === dias}
              className={atajoActivo === dias ? 'ring-1 ring-primary/40' : undefined}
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
      </div>
    </div>
  )
}
