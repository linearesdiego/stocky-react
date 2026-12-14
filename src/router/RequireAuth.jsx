import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { FullScreenLoader } from '@/components/common/FullScreenLoader.jsx'

/** Deja pasar solo con sesión iniciada; si no, manda al login. */
export function RequireAuth() {
  const { usuario, cargando } = useAuth()
  const location = useLocation()
  if (cargando) return <FullScreenLoader />
  if (!usuario) return <Navigate to="/login" replace state={{ desde: location.pathname + location.search }} />
  return <Outlet />
}
