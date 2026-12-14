import { AppError, PermissionError } from '@/lib/errors.js'

/**
 * Traduce los errores de axios / PostgREST a un AppError con un mensaje
 * entendible. Los triggers de la base ya devuelven mensajes en castellano.
 */
export function toAppError(error) {
  if (error instanceof AppError) return error

  const status = error?.response?.status
  const data = error?.response?.data ?? {}

  if (!error?.response) {
    return new AppError('No se pudo conectar con el servidor. Revisá tu conexión.', {
      code: 'red',
      cause: error,
    })
  }
  if (status === 401) {
    return new AppError('Tu sesión venció. Volvé a iniciar sesión.', { code: 'sesion', cause: error })
  }
  if (status === 403 || data.code === '42501') {
    return new PermissionError()
  }
  if (data.code === '23505') {
    return new AppError('Ya existe un registro con ese dato (código, nombre o CUIT repetido).', {
      code: 'duplicado',
      cause: error,
    })
  }
  if (data.code === '23503') {
    return new AppError('No se puede borrar porque otros datos lo usan.', {
      code: 'referencia',
      cause: error,
    })
  }
  if (data.code === 'P0001' && data.message) {
    return new AppError(data.message, { code: data.hint || 'regla', cause: error })
  }
  return new AppError(data.message || 'Algo salió mal. Probá de nuevo.', { code: data.code, cause: error })
}
