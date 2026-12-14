import { ROLES } from '@/modules/auth/utils/usuario.rules.js'

/**
 * Venta, compra o ajuste de stock. El stock del producto lo mueve
 * un trigger en la base cuando se registra el movimiento.
 * @typedef {Object} Movimiento
 * @property {number} id
 * @property {number} productoId
 * @property {{ nombre: string, codigo: string, unidad: string } | null} producto
 * @property {'venta'|'compra'|'ajuste'} tipo
 * @property {'rotura'|'vencimiento'|'conteo'|'inicial'|null} motivo
 * @property {number} cantidad
 * @property {number} diferencia
 * @property {number|null} precioUnitario
 * @property {number|null} costoUnitario
 * @property {string|null} nota
 * @property {{ nombre: string, email: string } | null} usuario
 * @property {string} createdAt
 */

export const TIPOS_MOVIMIENTO = Object.freeze({
  VENTA: 'venta',
  COMPRA: 'compra',
  AJUSTE: 'ajuste',
})

export const TIPO_MOVIMIENTO_LABEL = Object.freeze({
  venta: 'Venta',
  compra: 'Compra',
  ajuste: 'Ajuste',
})

export const MOTIVOS_AJUSTE = Object.freeze({
  ROTURA: 'rotura',
  VENCIMIENTO: 'vencimiento',
  CONTEO: 'conteo',
  INICIAL: 'inicial',
})

export const MOTIVO_AJUSTE_LABEL = Object.freeze({
  rotura: 'Rotura',
  vencimiento: 'Vencimiento',
  conteo: 'Conteo de stock',
  inicial: 'Stock inicial',
})

/** Motivos que el usuario puede elegir a mano ("inicial" lo usa el alta de producto). */
export const MOTIVOS_SELECCIONABLES = Object.freeze(['rotura', 'vencimiento', 'conteo'])

/**
 * Misma regla que la RLS: cualquiera vende, solo el admin compra o ajusta.
 * @param {{ rol: string } | null} usuario
 * @param {string} tipo
 */
export function puedeRegistrarMovimiento(usuario, tipo) {
  if (!usuario) return false
  if (tipo === TIPOS_MOVIMIENTO.VENTA) return true
  return usuario.rol === ROLES.ADMIN
}

/** En un conteo se informa el stock real (puede ser 0); en el resto, cuántas unidades se mueven. */
export function esConteo(datos) {
  return (
    datos.tipo === TIPOS_MOVIMIENTO.AJUSTE &&
    (datos.motivo === MOTIVOS_AJUSTE.CONTEO || datos.motivo === MOTIVOS_AJUSTE.INICIAL)
  )
}

/**
 * Calcula cómo va a quedar el stock, para mostrarlo antes de confirmar.
 * @param {number} stockActual
 * @param {{ tipo: string, motivo?: string, cantidad: number }} datos
 */
export function calcularStockResultante(stockActual, datos) {
  const cantidad = Number(datos.cantidad) || 0
  if (datos.tipo === TIPOS_MOVIMIENTO.COMPRA) return stockActual + cantidad
  if (esConteo(datos)) return cantidad
  return stockActual - cantidad
}

/**
 * @param {{ tipo: string, motivo?: string, cantidad: number, precioUnitario?: number|null }} datos
 * @param {{ stockActual?: number }} [contexto]
 */
export function validarMovimiento(datos, { stockActual } = {}) {
  const errores = {}

  if (!datos.productoId) errores.productoId = 'Elegí un producto.'
  if (!Object.values(TIPOS_MOVIMIENTO).includes(datos.tipo)) errores.tipo = 'Elegí el tipo de movimiento.'

  if (datos.tipo === TIPOS_MOVIMIENTO.AJUSTE && !Object.values(MOTIVOS_AJUSTE).includes(datos.motivo)) {
    errores.motivo = 'Elegí el motivo del ajuste.'
  }

  const minimo = esConteo(datos) ? 0 : 1
  if (!Number.isInteger(datos.cantidad) || datos.cantidad < minimo) {
    errores.cantidad =
      minimo === 0 ? 'Ingresá el stock contado (0 o más).' : 'Ingresá una cantidad mayor a 0.'
  } else if (stockActual !== undefined && calcularStockResultante(stockActual, datos) < 0) {
    errores.cantidad = `Stock insuficiente: hay ${stockActual}.`
  }

  if (datos.precioUnitario != null && (!Number.isFinite(datos.precioUnitario) || datos.precioUnitario < 0)) {
    errores.precioUnitario = 'Ingresá un precio válido.'
  }

  return errores
}
