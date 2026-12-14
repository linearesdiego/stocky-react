import { formatearFecha } from '@/lib/format.js'
import { nombreVisible } from '@/modules/auth/utils/usuario.rules.js'
import { Badge } from '@/components/ui/badge.jsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'
import { RolSelect } from './RolSelect.jsx'

/**
 * @param {{ usuarios: import('@/modules/auth/utils/usuario.rules.js').Usuario[], usuarioActualId: string,
 *           cambiando: string | null, onCambiarRol: (usuario: object, rol: string) => void }} props
 */
export function UsuariosTable({ usuarios, usuarioActualId, cambiando, onCambiarRol }) {
  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Usuario</TableHead>
            <TableHead className="w-48">Rol</TableHead>
            <TableHead>Alta</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {usuarios.map((u) => {
            const esYo = u.id === usuarioActualId
            return (
              <TableRow key={u.id}>
                <TableCell>
                  <p className="flex items-center gap-2 font-medium">
                    {nombreVisible(u)}
                    {esYo && <Badge variant="secondary">Vos</Badge>}
                  </p>
                  <p className="text-sm text-muted-foreground">{u.email}</p>
                </TableCell>
                <TableCell>
                  <RolSelect
                    id={`rol-${u.id}`}
                    value={u.rol}
                    disabled={esYo || cambiando === u.id}
                    onChange={(rol) => rol !== u.rol && onCambiarRol(u, rol)}
                  />
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{formatearFecha(u.createdAt)}</TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
