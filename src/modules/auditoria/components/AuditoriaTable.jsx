import { cn } from 'cn'
import { ACCION_AUDITORIA_LABEL } from '../utils/auditoria.constants.js'
import { nombreVisible } from '@/modules/auth/utils/usuario.rules.js'
import { formatearFecha } from '@/lib/format.js'
import { Badge } from '@/components/ui/badge.jsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'
import { CambiosDetalle } from './CambiosDetalle.jsx'

const ESTILOS = {
  alta: 'bg-success-soft text-success',
  edicion: 'bg-accent text-accent-foreground',
  baja: 'bg-danger-soft text-destructive',
}

export function AuditoriaTable({ registros, nombres }) {
  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Fecha</TableHead>
            <TableHead>Acción</TableHead>
            <TableHead>Producto</TableHead>
            <TableHead>Cambios</TableHead>
            <TableHead>Usuario</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {registros.map((r) => (
            <TableRow key={r.id} className="align-top">
              <TableCell className="text-sm whitespace-nowrap text-muted-foreground">
                {formatearFecha(r.createdAt)}
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={cn('border-transparent', ESTILOS[r.accion])}>
                  {ACCION_AUDITORIA_LABEL[r.accion] ?? r.accion}
                </Badge>
              </TableCell>
              <TableCell className="max-w-48 truncate font-medium">{r.productoNombre}</TableCell>
              <TableCell className="whitespace-normal">
                <CambiosDetalle cambios={r.cambios} nombres={nombres} />
              </TableCell>
              <TableCell className="max-w-40 truncate text-sm">
                {r.usuario ? nombreVisible(r.usuario) : '—'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
