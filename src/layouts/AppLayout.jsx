import { Outlet } from 'react-router'
import { TooltipProvider } from '@/components/ui/tooltip.jsx'
import { AppSidebar } from '@/components/layout/AppSidebar.jsx'
import { MobileHeader } from '@/components/layout/MobileHeader.jsx'
import { useSidebarColapsado } from '@/hooks/useSidebarColapsado.js'

export function AppLayout() {
  const [colapsado, setColapsado] = useSidebarColapsado()

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex min-h-svh">
        <AppSidebar colapsado={colapsado} onColapsar={setColapsado} />
        <div className="min-w-0 flex-1">
          <MobileHeader />
          <main className="mx-auto max-w-6xl px-4 py-6 lg:px-8 lg:py-8">
            <Outlet />
          </main>
        </div>
      </div>
    </TooltipProvider>
  )
}
