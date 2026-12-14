import { NavLink } from 'react-router'
import { cn } from 'cn'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip.jsx'
import { SECCIONES } from './navegacion.js'

function Enlace({ to, label, icon: Icono, colapsado, onNavigate }) {
  const link = (
    <NavLink
      to={to}
      onClick={onNavigate}
      aria-label={colapsado ? label : undefined}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
          colapsado && 'justify-center px-0',
          isActive
            ? 'bg-primary/15 text-primary'
            : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
        )
      }
    >
      <Icono className="size-4 shrink-0" aria-hidden="true" />
      {!colapsado && <span className="truncate">{label}</span>}
    </NavLink>
  )

  if (!colapsado) return link
  return (
    <Tooltip>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}

/** Lista de secciones y enlaces del menú. `onNavigate` sirve para cerrar el menú en el celular. */
export function SidebarNav({ colapsado = false, onNavigate }) {
  const { esAdmin } = useAuth()
  return (
    <nav aria-label="Principal" className="grid gap-5">
      {SECCIONES.filter((s) => !s.soloAdmin || esAdmin).map((seccion) => (
        <div key={seccion.titulo} className="grid gap-1">
          {colapsado ? (
            <div className="mx-auto mb-1 h-px w-6 bg-border" aria-hidden="true" />
          ) : (
            <p className="px-3 pb-1 text-xs font-semibold tracking-wide text-muted-foreground/80 uppercase">
              {seccion.titulo}
            </p>
          )}
          {seccion.enlaces.map((enlace) => (
            <Enlace key={enlace.to} {...enlace} colapsado={colapsado} onNavigate={onNavigate} />
          ))}
        </div>
      ))}
    </nav>
  )
}
