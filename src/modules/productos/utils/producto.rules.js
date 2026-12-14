/**
 * @typedef {Object} Producto
 * @property {number} id
 * @property {string} codigo
 * @property {string} nombre
 * @property {string} [descripcion]
 * @property {number|null} categoriaId
 * @property {string|null} categoria
 * @property {number|null} proveedorId
 * @property {string|null} proveedor
 * @property {number} cantidad
 * @property {number} stockMinimo
 * @property {string} unidad
 * @property {number} precioCosto
 * @property {number} precioVenta
 * @property {string} [createdAt]
 * @property {string} [updatedAt]
 */

export const ESTADO_STOCK = Object.freeze({
  EN_STOCK: 'en_stock',
  STOCK_BAJO: 'stock_bajo',
  SIN_STOCK: 'sin_stock',
})

export const ESTADO_STOCK_LABEL = Object.freeze({
  [ESTADO_STOCK.EN_STOCK]: 'En stock',
  [ESTADO_STOCK.STOCK_BAJO]: 'Stock bajo',
  [ESTADO_STOCK.SIN_STOCK]: 'Sin stock',
})

export const UNIDADES = Object.freeze(['u.', 'caja', 'paquete', 'kg', 'g', 'l', 'ml', 'm'])

/**
 * El estado no se guarda en la base: se calcula comparando
 * la cantidad con el stock mínimo (igual que en el esquema SQL).
 * @param {Pick<Producto, 'cantidad'|'stockMinimo'>} producto
 */
export function calcularEstadoStock({ cantidad, stockMinimo }) {
  if (cantidad <= 0) return ESTADO_STOCK.SIN_STOCK
  if (cantidad <= stockMinimo) return ESTADO_STOCK.STOCK_BAJO
  return ESTADO_STOCK.EN_STOCK
}

/** Ganancia por unidad, en porcentaje sobre el costo. */
export function calcularMargen({ precioCosto, precioVenta }) {
  if (!precioCosto) return null
  return ((precioVenta - precioCosto) / precioCosto) * 100
}

/** @param {Producto[]} productos */
export function resumirInventario(productos) {
  return productos.reduce(
    (resumen, p) => {
      const estado = calcularEstadoStock(p)
      resumen.total += 1
      if (estado === ESTADO_STOCK.STOCK_BAJO) resumen.stockBajo += 1
      if (estado === ESTADO_STOCK.SIN_STOCK) resumen.sinStock += 1
      resumen.valorCosto += p.cantidad * p.precioCosto
      resumen.valorVenta += p.cantidad * p.precioVenta
      return resumen
    },
    { total: 0, stockBajo: 0, sinStock: 0, valorCosto: 0, valorVenta: 0 },
  )
}

const esEnteroNoNegativo = (v) => Number.isInteger(v) && v >= 0
const esNumeroNoNegativo = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0

/**
 * Reglas de negocio de un producto. Devuelve los errores por campo
 * (objeto vacío si está todo bien).
 * @param {Partial<Producto> & { stockInicial?: number }} datos
 * @param {{ esAlta?: boolean }} [opciones]
 */
export function validarProducto(datos, { esAlta = false } = {}) {
  const errores = {}

  if (!datos.codigo?.trim()) errores.codigo = 'Ingresá el código.'
  else if (datos.codigo.trim().length > 40) errores.codigo = 'Máximo 40 caracteres.'

  if (!datos.nombre?.trim()) errores.nombre = 'Ingresá el nombre.'
  else if (datos.nombre.trim().length > 120) errores.nombre = 'Máximo 120 caracteres.'

  if (!datos.unidad?.trim()) errores.unidad = 'Elegí la unidad.'

  if (!esEnteroNoNegativo(datos.stockMinimo)) errores.stockMinimo = 'Tiene que ser un número entero, 0 o más.'
  if (!esNumeroNoNegativo(datos.precioCosto)) errores.precioCosto = 'Ingresá un precio válido.'
  if (!esNumeroNoNegativo(datos.precioVenta)) errores.precioVenta = 'Ingresá un precio válido.'

  if (esAlta && !esEnteroNoNegativo(datos.stockInicial)) {
    errores.stockInicial = 'Tiene que ser un número entero, 0 o más.'
  }

  return errores
}

/** Deja los datos del formulario prolijos antes de guardarlos. */
export function normalizarProducto(datos) {
  return {
    codigo: datos.codigo.trim().toUpperCase(),
    nombre: datos.nombre.trim(),
    descripcion: datos.descripcion?.trim() || null,
    categoriaId: datos.categoriaId ?? null,
    proveedorId: datos.proveedorId ?? null,
    stockMinimo: datos.stockMinimo,
    unidad: datos.unidad.trim(),
    precioCosto: datos.precioCosto,
    precioVenta: datos.precioVenta,
  }
}
