import { Navigate, Outlet } from 'react-router'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'

/** Pantallas solo para administradores. */
export function RequireAdmin() {
  const { esAdmin } = useAuth()
  return esAdmin ? <Outlet /> : <Navigate to="/dashboard" replace />
}
