import { Navigate, Outlet } from 'react-router'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { FullScreenLoader } from '@/components/common/FullScreenLoader.jsx'

/** Si ya hay sesión, el login no tiene sentido: va directo a productos. */
export function RedirectIfAuthenticated() {
  const { usuario, cargando } = useAuth()
  if (cargando) return <FullScreenLoader />
  return usuario ? <Navigate to="/dashboard" replace /> : <Outlet />
}
