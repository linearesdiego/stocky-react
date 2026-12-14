import { PencilIcon, Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'

/** Botones Editar / Eliminar de una fila de tabla. */
export function RowActions({ nombre, onEditar, onEliminar }) {
  return (
    <div className="flex justify-end gap-1">
      <Button variant="ghost" size="icon" onClick={onEditar} aria-label={`Editar ${nombre}`}>
        <PencilIcon />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={onEliminar}
        aria-label={`Eliminar ${nombre}`}
        className="text-destructive hover:text-destructive"
      >
        <Trash2Icon />
      </Button>
    </div>
  )
}
