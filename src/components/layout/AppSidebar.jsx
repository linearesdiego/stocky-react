import { Link } from 'react-router'
import { PanelLeftCloseIcon, PanelLeftOpenIcon } from 'lucide-react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button.jsx'
import { Logo } from '@/components/common/Logo.jsx'
import { SidebarNav } from './SidebarNav.jsx'
import { ThemeToggle } from './ThemeToggle.jsx'
import { UserMenu } from './UserMenu.jsx'

/** Sidebar fijo de escritorio / notebook. Se puede achicar a solo íconos. */
export function AppSidebar({ colapsado, onColapsar }) {
  return (
    <aside
      className={cn(
        'sticky top-0 hidden h-svh shrink-0 flex-col border-r bg-card transition-[width] duration-200 lg:flex print:hidden',
        colapsado ? 'w-16' : 'w-60',
      )}
    >
      <div className={cn('flex h-16 items-center border-b px-4', colapsado && 'justify-center px-0')}>
        <Link to="/dashboard" aria-label="Stocky, ir al inicio">
          {colapsado ? <img src="/favicon.svg" alt="" className="size-8" /> : <Logo size="sm" />}
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <SidebarNav colapsado={colapsado} />
      </div>

      <div className="grid gap-1 border-t p-3">
        <div className={cn('flex items-center gap-1', colapsado ? 'flex-col' : 'justify-between')}>
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onColapsar(!colapsado)}
            aria-label={colapsado ? 'Expandir menú' : 'Achicar menú'}
          >
            {colapsado ? <PanelLeftOpenIcon /> : <PanelLeftCloseIcon />}
          </Button>
        </div>
        <UserMenu colapsado={colapsado} />
      </div>
    </aside>
  )
}
