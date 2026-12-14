import { useState } from 'react'
import { Link } from 'react-router'
import { MenuIcon } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet.jsx'
import { Logo } from '@/components/common/Logo.jsx'
import { SidebarNav } from './SidebarNav.jsx'
import { ThemeToggle } from './ThemeToggle.jsx'
import { UserMenu } from './UserMenu.jsx'

/** Barra superior para celulares y tablets: el menú se abre como panel lateral. */
export function MobileHeader() {
  const [abierto, setAbierto] = useState(false)

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-card/95 px-3 backdrop-blur lg:hidden print:hidden">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => setAbierto(true)} aria-label="Abrir menú">
          <MenuIcon />
        </Button>
        <Link to="/dashboard" aria-label="Stocky, ir al inicio">
          <Logo size="sm" />
        </Link>
      </div>
      <ThemeToggle />

      <Sheet open={abierto} onOpenChange={setAbierto}>
        <SheetContent side="left" className="flex w-72 flex-col gap-0 p-0">
          <SheetHeader className="h-14 justify-center border-b px-4">
            <SheetTitle asChild>
              <span>
                <Logo size="sm" />
              </span>
            </SheetTitle>
            <SheetDescription className="sr-only">Menú principal</SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-3 py-4">
            <SidebarNav onNavigate={() => setAbierto(false)} />
          </div>
          <div className="border-t p-3">
            <UserMenu />
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
