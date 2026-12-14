import {
  ArrowLeftRightIcon,
  LayoutDashboardIcon,
  HistoryIcon,
  PackageIcon,
  TagsIcon,
  TruckIcon,
  UsersIcon,
} from 'lucide-react'

/** Menú lateral agrupado por secciones. `soloAdmin` oculta la sección a los empleados. */
export const SECCIONES = [
  {
    titulo: 'General',
    enlaces: [{ to: '/dashboard', label: 'Inicio', icon: LayoutDashboardIcon }],
  },
  {
    titulo: 'Inventario',
    enlaces: [
      { to: '/movimientos', label: 'Ventas y compras', icon: ArrowLeftRightIcon },
      { to: '/productos', label: 'Productos', icon: PackageIcon },
    ],
  },
  {
    titulo: 'Catálogo',
    enlaces: [
      { to: '/categorias', label: 'Categorías', icon: TagsIcon },
      { to: '/proveedores', label: 'Proveedores', icon: TruckIcon },
    ],
  },
  {
    titulo: 'Administración',
    soloAdmin: true,
    enlaces: [
      { to: '/usuarios', label: 'Usuarios', icon: UsersIcon },
      { to: '/auditoria', label: 'Auditoría', icon: HistoryIcon },
    ],
  },
]
