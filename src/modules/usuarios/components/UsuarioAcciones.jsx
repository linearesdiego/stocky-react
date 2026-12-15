import { MoreHorizontalIcon, UserCheckIcon, UserXIcon } from 'lucide-react'
import { nombreVisible } from '@/modules/auth/utils/usuario.rules.js'
import { Button } from '@/components/ui/button.jsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu.jsx'

/** Menú "..." de cada usuario: habilitar o deshabilitar la cuenta. */
export function UsuarioAcciones({ usuario, disabled, onCambiarEstado }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          disabled={disabled}
          aria-label={`Acciones para ${nombreVisible(usuario)}`}
        >
          <MoreHorizontalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        {usuario.activo ? (
          <DropdownMenuItem variant="destructive" onSelect={() => onCambiarEstado(usuario, false)}>
            <UserXIcon /> Deshabilitar usuario
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem onSelect={() => onCambiarEstado(usuario, true)}>
            <UserCheckIcon /> Habilitar usuario
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
