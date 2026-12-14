import { ChevronsUpDownIcon, LogOutIcon } from 'lucide-react'
import { useNavigate } from 'react-router'
import { cn } from 'cn'
import { ROL_LABEL, nombreVisible } from '@/modules/auth/utils/usuario.rules.js'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu.jsx'

function iniciales(texto) {
  return texto
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('')
}

/** Bloque del usuario al pie del sidebar, con el menú para cerrar sesión. */
export function UserMenu({ colapsado = false }) {
  const { usuario, cerrarSesion } = useAuth()
  const navigate = useNavigate()
  const nombre = nombreVisible(usuario)

  async function salir() {
    await cerrarSesion()
    navigate('/login', { replace: true })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          'flex w-full items-center gap-3 rounded-md p-2 text-left transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
          colapsado && 'justify-center',
        )}
        aria-label={`Cuenta de ${nombre}`}
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
          {iniciales(nombre)}
        </span>
        {!colapsado && (
          <>
            <span className="grid min-w-0 flex-1">
              <span className="truncate text-sm font-medium">{nombre}</span>
              <span className="truncate text-xs text-muted-foreground">{ROL_LABEL[usuario?.rol]}</span>
            </span>
            <ChevronsUpDownIcon className="size-4 text-muted-foreground" aria-hidden="true" />
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="w-60">
        <DropdownMenuLabel className="grid gap-0.5">
          <span className="truncate">{nombre}</span>
          <span className="truncate text-xs font-normal text-muted-foreground">{usuario?.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={salir}>
          <LogOutIcon />
          Cerrar sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
