import { useState } from 'react'
import { toast } from 'sonner'
import { ValidationError } from '@/lib/errors.js'
import { useCategorias } from '@/modules/categorias/hooks/useCategorias.js'
import { useProveedores } from '@/modules/proveedores/hooks/useProveedores.js'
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
import { ProductoForm } from './ProductoForm.jsx'

/** Modal de alta o edición. Si recibe `producto`, edita; si no, da de alta. */
export function ProductoFormDialog({ open, onOpenChange, producto, onGuardar }) {
  const { categorias } = useCategorias()
  const { proveedores } = useProveedores()
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)
  const esAlta = !producto

  function cambiarApertura(abierto) {
    if (enviando) return
    if (!abierto) setErrores({})
    onOpenChange(abierto)
  }

  async function guardar(datos) {
    setEnviando(true)
    setErrores({})
    try {
      await onGuardar(datos)
      toast.success(esAlta ? 'Producto dado de alta.' : 'Cambios guardados.')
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
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{esAlta ? 'Nuevo producto' : `Editar ${producto.nombre}`}</DialogTitle>
          <DialogDescription>
            {esAlta
              ? 'Completá los datos para darlo de alta en el inventario.'
              : 'El stock no se edita acá: se cambia registrando una venta, compra o ajuste.'}
          </DialogDescription>
        </DialogHeader>

        {open && (
          <ProductoForm
            key={producto?.id ?? 'nuevo'}
            id="producto-form"
            producto={producto}
            categorias={categorias}
            proveedores={proveedores}
            errores={errores}
            onSubmit={guardar}
          />
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={enviando}>
            Cancelar
          </Button>
          <Button type="submit" form="producto-form" disabled={enviando}>
            {enviando && <Spinner />}
            {esAlta ? 'Dar de alta' : 'Guardar cambios'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
