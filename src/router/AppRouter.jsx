import { Navigate, RouterProvider, createBrowserRouter } from 'react-router'
import { AppLayout } from '@/layouts/AppLayout.jsx'
import { LoginPage } from '@/modules/auth/pages/LoginPage.jsx'
import { NotFoundPage } from '@/pages/NotFoundPage.jsx'
import { FullScreenLoader } from '@/components/common/FullScreenLoader.jsx'
import { RequireAuth } from '@/router/RequireAuth.jsx'
import { RequireAdmin } from '@/router/RequireAdmin.jsx'
import { RedirectIfAuthenticated } from '@/router/RedirectIfAuthenticated.jsx'

/** Carga cada pantalla recién cuando se visita (code splitting). */
const pagina = (cargar, nombre) => async () => ({ Component: (await cargar())[nombre] })

const router = createBrowserRouter([
  {
    element: <RedirectIfAuthenticated />,
    children: [{ path: '/login', element: <LoginPage /> }],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/', element: <Navigate to="/dashboard" replace /> },
          {
            path: '/dashboard',
            lazy: pagina(() => import('@/modules/dashboard/pages/DashboardPage.jsx'), 'DashboardPage'),
          },
          {
            path: '/productos',
            lazy: pagina(() => import('@/modules/productos/pages/ProductosPage.jsx'), 'ProductosPage'),
          },
          {
            path: '/movimientos',
            lazy: pagina(() => import('@/modules/movimientos/pages/MovimientosPage.jsx'), 'MovimientosPage'),
          },
          {
            path: '/categorias',
            lazy: pagina(() => import('@/modules/categorias/pages/CategoriasPage.jsx'), 'CategoriasPage'),
          },
          {
            path: '/proveedores',
            lazy: pagina(() => import('@/modules/proveedores/pages/ProveedoresPage.jsx'), 'ProveedoresPage'),
          },
          {
            element: <RequireAdmin />,
            children: [
              {
                path: '/usuarios',
                lazy: pagina(() => import('@/modules/usuarios/pages/UsuariosPage.jsx'), 'UsuariosPage'),
              },
              {
                path: '/auditoria',
                lazy: pagina(() => import('@/modules/auditoria/pages/AuditoriaPage.jsx'), 'AuditoriaPage'),
              },
            ],
          },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])

export function AppRouter() {
  return <RouterProvider router={router} hydrateFallbackElement={<FullScreenLoader />} />
}
