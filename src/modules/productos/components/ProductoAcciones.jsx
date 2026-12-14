import {
  HistoryIcon,
  MoreHorizontalIcon,
  PencilIcon,
  ShoppingCartIcon,
  SlidersHorizontalIcon,
  Trash2Icon,
  TruckIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu.jsx'

/** Menú "..." de cada fila. Las acciones de admin solo aparecen si corresponde. */
export function ProductoAcciones({ producto, esAdmin, onAccion }) {
  const accion = (tipo) => () => onAccion(tipo, producto)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`Acciones para ${producto.nombre}`}>
          <MoreHorizontalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuItem onSelect={accion('venta')} disabled={producto.cantidad === 0}>
          <ShoppingCartIcon /> Registrar venta
        </DropdownMenuItem>
        {esAdmin && (
          <>
            <DropdownMenuItem onSelect={accion('compra')}>
              <TruckIcon /> Registrar compra
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={accion('ajuste')}>
              <SlidersHorizontalIcon /> Ajustar stock
            </DropdownMenuItem>
          </>
        )}
        <DropdownMenuItem onSelect={accion('historial')}>
          <HistoryIcon /> Ver movimientos
        </DropdownMenuItem>
        {esAdmin && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={accion('editar')}>
              <PencilIcon /> Editar
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onSelect={accion('eliminar')}>
              <Trash2Icon /> Eliminar
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
