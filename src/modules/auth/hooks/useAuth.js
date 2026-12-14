import { use } from 'react'
import { AuthContext } from '../context/AuthContext.js'

export function useAuth() {
  const auth = use(AuthContext)
  if (!auth) throw new Error('useAuth tiene que usarse dentro de <AuthProvider>.')
  return auth
}
