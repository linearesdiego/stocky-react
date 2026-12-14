import { useCallback } from 'react'
import { useSearchParams } from 'react-router'

/**
 * Filtros, búsqueda y página guardados en la URL (?q=...&pagina=2),
 * así se pueden compartir, recargar y volver atrás sin perderlos.
 */
export function useParametrosUrl() {
  const [searchParams, setSearchParams] = useSearchParams()

  const leer = useCallback(
    (nombre, porDefecto = '') => searchParams.get(nombre) ?? porDefecto,
    [searchParams],
  )

  /** Cambia varios parámetros a la vez. Un valor vacío o null lo borra. Vuelve a la página 1 salvo que se cambie la página. */
  const cambiar = useCallback(
    (cambios) => {
      setSearchParams(
        (actual) => {
          const nuevo = new URLSearchParams(actual)
          for (const [clave, valor] of Object.entries(cambios)) {
            if (valor === null || valor === undefined || valor === '') nuevo.delete(clave)
            else nuevo.set(clave, String(valor))
          }
          if (!('pagina' in cambios)) nuevo.delete('pagina')
          return nuevo
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const pagina = Math.max(1, Number(searchParams.get('pagina')) || 1)

  return { leer, cambiar, pagina }
}
