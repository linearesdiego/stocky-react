import { useState } from 'react'
import { toast } from 'sonner'
import { ValidationError } from '@/lib/errors.js'
import { useRegistrarMovimiento } from '../hooks/useMovimientos.js'
import { Button } from '@/components/ui/button.jsx'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog.jsx'
import { Spinner } from '@/components/common/Spinner.jsx'
import { MovimientoForm } from './MovimientoForm.jsx'

const MENSAJE_EXITO = {
  venta: 'Venta registrada.',
  compra: 'Compra registrada.',
  ajuste: 'Ajuste registrado.',
}

/**
 * Modal para registrar un movimiento. Con `producto` queda fijo;
 * sin él, se elige de la lista `productos`.
 */
export function MovimientoFormDialog({
  open,
  onOpenChange,
  producto,
  productos = [],
  tipoInicial,
  onRegistrado,
}) {
  const registrar = useRegistrarMovimiento()
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)

  function cambiarApertura(abierto) {
    if (enviando) return
    if (!abierto) setErrores({})
    onOpenChange(abierto)
  }

  async function guardar(datos, contexto) {
    setEnviando(true)
    setErrores({})
    try {
      const movimiento = await registrar(datos, contexto)
      toast.success(MENSAJE_EXITO[movimiento.tipo] ?? 'Movimiento registrado.')
      onRegistrado?.(movimiento)
      setErrores({})
      onOpenChange(false)
    } catch (error) {
      if (error instanceof ValidationError) setErrores(error.errores)
      else toast.error(error.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={cambiarApertura}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Registrar movimiento</DialogTitle>
          <DialogDescription>
            {producto ? `${producto.codigo} · ${producto.nombre}` : 'Venta, compra o ajuste de stock.'}
          </DialogDescription>
        </DialogHeader>

        {open && (
          <MovimientoForm
            id="movimiento-form"
            producto={producto}
            productos={productos}
            tipoInicial={tipoInicial}
            errores={errores}
            onSubmit={guardar}
          />
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={enviando}>
            Cancelar
          </Button>
          <Button type="submit" form="movimiento-form" disabled={enviando}>
            {enviando && <Spinner />}
            Registrar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
