import { useCallback, useEffect, useMemo, useState } from 'react'
import { esAdmin } from '../utils/usuario.rules.js'
import { AuthContext } from './AuthContext.js'
import { authService } from '../services/auth.service.js'

/** Mantiene en memoria quién está logueado y su rol. */
export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    let activo = true

    authService
      .obtenerUsuarioActual()
      .then((u) => activo && setUsuario(u))
      .catch(() => activo && setUsuario(null))
      .finally(() => activo && setCargando(false))

    const dejarDeEscuchar = authService.escucharSesion((evento) => {
      if (evento === 'SIGNED_OUT') setUsuario(null)
    })

    return () => {
      activo = false
      dejarDeEscuchar()
    }
  }, [])

  const iniciarSesion = useCallback(async (credenciales) => {
    const perfil = await authService.iniciarSesion(credenciales)
    setUsuario(perfil)
    return perfil
  }, [])

  const cerrarSesion = useCallback(async () => {
    await authService.cerrarSesion()
    setUsuario(null)
  }, [])

  const valor = useMemo(
    () => ({ usuario, cargando, esAdmin: esAdmin(usuario), iniciarSesion, cerrarSesion }),
    [usuario, cargando, iniciarSesion, cerrarSesion],
  )

  return <AuthContext value={valor}>{children}</AuthContext>
}
