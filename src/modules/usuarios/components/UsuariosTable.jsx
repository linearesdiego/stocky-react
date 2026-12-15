import { formatearFecha } from '@/lib/format.js'
import { nombreVisible } from '@/modules/auth/utils/usuario.rules.js'
import { cn } from 'cn'
import { Badge } from '@/components/ui/badge.jsx'
import { ResponsiveTable } from '@/components/common/ResponsiveTable.jsx'
import { RolSelect } from './RolSelect.jsx'
import { UsuarioAcciones } from './UsuarioAcciones.jsx'

/**
 * @param {{ usuarios: import('@/modules/auth/utils/usuario.rules.js').Usuario[], usuarioActualId: string,
 *           cambiando: string | null, onCambiarRol: (usuario: object, rol: string) => void,
 *           onCambiarEstado: (usuario: object, habilitado: boolean) => void }} props
 */
export function UsuariosTable({ usuarios, usuarioActualId, cambiando, onCambiarRol, onCambiarEstado }) {
  const columnas = [
    {
      id: 'usuario',
      header: 'Usuario',
      className: 'max-w-72',
      card: 'titulo',
      cell: (u) => (
        <>
          <p className="flex items-center gap-2 font-medium">
            {nombreVisible(u)}
            {u.id === usuarioActualId && <Badge variant="secondary">Vos</Badge>}
          </p>
          <p className="truncate text-sm text-muted-foreground">{u.email}</p>
        </>
      ),
    },
    {
      id: 'rol',
      header: 'Rol',
      headClassName: 'w-48',
      cell: (u) => (
        <RolSelect
          id={`rol-${u.id}`}
          value={u.rol}
          disabled={u.id === usuarioActualId || cambiando === u.id}
          onChange={(rol) => rol !== u.rol && onCambiarRol(u, rol)}
        />
      ),
    },
    {
      id: 'estado',
      header: 'Estado',
      cell: (u) => (
        <Badge
          variant="outline"
          className={cn(
            'border-transparent',
            u.activo ? 'bg-success-soft text-success' : 'bg-danger-soft text-destructive',
          )}
        >
          {u.activo ? 'Habilitado' : 'Deshabilitado'}
        </Badge>
      ),
    },
    {
      id: 'alta',
      header: 'Alta',
      className: 'text-sm text-muted-foreground',
      cell: (u) => formatearFecha(u.createdAt),
    },
    {
      id: 'acciones',
      header: <span className="sr-only">Acciones</span>,
      className: 'w-12 text-right',
      card: 'acciones',
      cell: (u) =>
        u.id !== usuarioActualId && (
          <UsuarioAcciones usuario={u} disabled={cambiando === u.id} onCambiarEstado={onCambiarEstado} />
        ),
    },
  ]

  return <ResponsiveTable items={usuarios} columns={columnas} label="Usuarios" />
}
