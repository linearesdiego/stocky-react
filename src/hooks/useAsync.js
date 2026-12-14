import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Ejecuta una función async al montar (y cuando cambian las deps)
 * y expone { data, error, cargando, actualizando, recargar }.
 * - cargando: primera carga (todavía no hay datos)
 * - actualizando: se está recargando pero se siguen mostrando los datos viejos
 * Si llegan dos respuestas, se queda solo con la última.
 */
export function useAsync(fn, deps = []) {
  const [estado, setEstado] = useState({ data: null, error: null, cargando: true, actualizando: false })
  const ultimoPedido = useRef(0)

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const ejecutar = useCallback(fn, deps)

  const recargar = useCallback(async () => {
    const pedido = ++ultimoPedido.current
    setEstado((e) => ({ ...e, cargando: e.data == null, actualizando: e.data != null, error: null }))
    try {
      const data = await ejecutar()
      if (pedido === ultimoPedido.current)
        setEstado({ data, error: null, cargando: false, actualizando: false })
    } catch (error) {
      if (pedido === ultimoPedido.current)
        setEstado({ data: null, error, cargando: false, actualizando: false })
    }
  }, [ejecutar])

  useEffect(() => {
    recargar()
  }, [recargar])

  return { ...estado, recargar }
}
