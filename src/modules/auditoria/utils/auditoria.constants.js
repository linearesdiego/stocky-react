/**
 * Registro de quién creó, editó o borró un producto (lo escribe un trigger).
 * @typedef {Object} RegistroAuditoria
 * @property {number} id
 * @property {number} productoId
 * @property {string} productoNombre
 * @property {'alta'|'edicion'|'baja'} accion
 * @property {Record<string, { antes: unknown, despues: unknown }>} cambios
 * @property {{ nombre: string, email: string } | null} usuario
 * @property {string} createdAt
 */

export const ACCION_AUDITORIA_LABEL = Object.freeze({
  alta: 'Alta',
  edicion: 'Edición',
  baja: 'Baja',
})

/** Nombres lindos para las columnas de la tabla productos. */
export const CAMPO_PRODUCTO_LABEL = Object.freeze({
  codigo: 'Código',
  nombre: 'Nombre',
  descripcion: 'Descripción',
  categoria_id: 'Categoría',
  proveedor_id: 'Proveedor',
  stock_minimo: 'Stock mínimo',
  unidad: 'Unidad',
  precio_costo: 'Precio de costo',
  precio_venta: 'Precio de venta',
  creado_por: 'Creado por',
})
