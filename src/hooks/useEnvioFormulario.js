import { useCallback, useState } from 'react'
import { toast } from 'sonner'
import { ValidationError } from '@/lib/errors.js'

/**
 * Maneja el envío de un formulario: estado "enviando", errores por campo
 * (ValidationError) y toast de éxito / error.
 */
export function useEnvioFormulario() {
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)

  const enviar = useCallback(async (accion, { exito } = {}) => {
    setEnviando(true)
    setErrores({})
    try {
      const resultado = await accion()
      if (exito) toast.success(exito)
      return { ok: true, resultado }
    } catch (error) {
      if (error instanceof ValidationError) setErrores(error.errores)
      else toast.error(error.message)
      return { ok: false, error }
    } finally {
      setEnviando(false)
    }
  }, [])

  const limpiar = useCallback(() => setErrores({}), [])

  return { errores, enviando, enviar, limpiar }
}
