import { useAuth } from '../hooks/useAuth.js'

/** Renderiza a sus hijos solo si el usuario logueado es admin. */
export function AdminOnly({ children, fallback = null }) {
  const { esAdmin } = useAuth()
  return esAdmin ? children : fallback
}
