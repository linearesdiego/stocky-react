/**
 * Error propio de la aplicación. Todas las capas lanzan este error
 * con un mensaje listo para mostrarle al usuario.
 */
export class AppError extends Error {
  /**
   * @param {string} message Mensaje para el usuario (en castellano).
   * @param {{ code?: string, cause?: unknown }} [opciones]
   */
  constructor(message, { code = 'error', cause } = {}) {
    super(message)
    this.name = 'AppError'
    this.code = code
    this.cause = cause
  }
}

/** Error de validación con el detalle campo por campo. */
export class ValidationError extends AppError {
  /** @param {Record<string, string>} errores */
  constructor(errores, message = 'Revisá los datos marcados.') {
    super(message, { code: 'validacion' })
    this.name = 'ValidationError'
    this.errores = errores
  }
}

export class PermissionError extends AppError {
  constructor(message = 'No tenés permiso para hacer esto.') {
    super(message, { code: 'permiso' })
    this.name = 'PermissionError'
  }
}
