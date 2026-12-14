import { useEffect, useState } from 'react'

const CLAVE = 'stocky-sidebar-colapsado'

/** Recuerda si el sidebar está achicado (solo íconos) entre visitas. */
export function useSidebarColapsado() {
  const [colapsado, setColapsado] = useState(() => localStorage.getItem(CLAVE) === 'si')
  useEffect(() => localStorage.setItem(CLAVE, colapsado ? 'si' : 'no'), [colapsado])
  return [colapsado, setColapsado]
}
