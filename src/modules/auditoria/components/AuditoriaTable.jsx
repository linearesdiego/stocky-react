import { cn } from 'cn'
import { ACCION_AUDITORIA_LABEL } from '../utils/auditoria.constants.js'
import { nombreVisible } from '@/modules/auth/utils/usuario.rules.js'
import { formatearFecha } from '@/lib/format.js'
import { Badge } from '@/components/ui/badge.jsx'
import { ResponsiveTable } from '@/components/common/ResponsiveTable.jsx'
import { CambiosDetalle } from './CambiosDetalle.jsx'

const ESTILOS = {
  alta: 'bg-success-soft text-success',
  edicion: 'bg-accent text-accent-foreground',
  baja: 'bg-danger-soft text-destructive',
}

function AccionBadge({ accion }) {
  return (
    <Badge variant="outline" className={cn('border-transparent', ESTILOS[accion])}>
      {ACCION_AUDITORIA_LABEL[accion] ?? accion}
    </Badge>
  )
}

export function AuditoriaTable({ registros, nombres }) {
  const columnas = [
    {
      id: 'fecha',
      header: 'Fecha',
      className: 'text-sm whitespace-nowrap text-muted-foreground',
      cell: (r) => formatearFecha(r.createdAt),
    },
    {
      id: 'accion',
      header: 'Acción',
      card: 'acciones',
      cell: (r) => <AccionBadge accion={r.accion} />,
      cardCell: (r) => (
        <div className="pt-1 pr-2">
          <AccionBadge accion={r.accion} />
        </div>
      ),
    },
    {
      id: 'producto',
      header: 'Producto',
      className: 'max-w-48 truncate font-medium',
      card: 'titulo',
      cell: (r) => r.productoNombre,
      cardCell: (r) => <p className="font-medium">{r.productoNombre}</p>,
    },
    {
      id: 'cambios',
      header: 'Cambios',
      className: 'whitespace-normal',
      card: 'ancho',
      cell: (r) => <CambiosDetalle cambios={r.cambios} nombres={nombres} />,
    },
    {
      id: 'usuario',
      header: 'Usuario',
      className: 'max-w-40 truncate text-sm',
      cell: (r) => (r.usuario ? nombreVisible(r.usuario) : '—'),
    },
  ]

  return <ResponsiveTable items={registros} columns={columnas} rowClassName="align-top" label="Auditoría" />
}
