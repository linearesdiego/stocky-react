import { useEffect, useState } from 'react'

/** Devuelve el valor recién cuando dejó de cambiar por `ms` milisegundos. */
export function useDebounce(valor, ms = 300) {
  const [demorado, setDemorado] = useState(valor)
  useEffect(() => {
    const espera = setTimeout(() => setDemorado(valor), ms)
    return () => clearTimeout(espera)
  }, [valor, ms])
  return demorado
}
