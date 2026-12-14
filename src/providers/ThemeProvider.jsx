import { useEffect, useMemo, useState } from 'react'
import { ThemeContext } from '@/context/ThemeContext.js'

const CLAVE = 'stocky-tema'

/** Tema claro / oscuro guardado en localStorage (oscuro por defecto, como en la versión Svelte). */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem(CLAVE) ?? 'dark')

  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle('dark', theme === 'dark')
    html.style.colorScheme = theme
    localStorage.setItem(CLAVE, theme)
  }, [theme])

  const valor = useMemo(() => ({ theme, setTheme }), [theme])
  return <ThemeContext value={valor}>{children}</ThemeContext>
}
