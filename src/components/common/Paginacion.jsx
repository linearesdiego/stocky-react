import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'

/** Anterior / Siguiente con "Página X de Y". Si entra todo en una página, no se muestra. */
export function Paginacion({ pagina, totalPaginas, onCambiar }) {
  if (totalPaginas <= 1) return null
  return (
    <nav className="mt-4 flex items-center justify-between gap-4 print:hidden" aria-label="Paginación">
      <Button variant="outline" size="sm" disabled={pagina <= 1} onClick={() => onCambiar(pagina - 1)}>
        <ChevronLeftIcon /> Anterior
      </Button>
      <span className="text-sm text-muted-foreground">
        Página {pagina} de {totalPaginas}
      </span>
      <Button
        variant="outline"
        size="sm"
        disabled={pagina >= totalPaginas}
        onClick={() => onCambiar(pagina + 1)}
      >
        Siguiente <ChevronRightIcon />
      </Button>
    </nav>
  )
}
