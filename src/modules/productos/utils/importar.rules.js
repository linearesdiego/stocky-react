// Reglas para importar productos desde un CSV (el que se arma con la plantilla en Excel).
// Las usa la vista previa y el servicio, así lo que se ve es exactamente lo que se guarda.
import { leerCsv } from '@/lib/csv.js'

export const MAX_FILAS = 500

/** Las columnas de la plantilla, en orden. */
export const COLUMNAS = [
  'codigo',
  'nombre',
  'categoria',
  'proveedor',
  'stock_inicial',
  'stock_minimo',
  'unidad',
  'precio_costo',
  'precio_venta',
  'descripcion',
]

/** Dos filas de ejemplo para la plantilla. */
export const EJEMPLOS = [
  [
    'LAB-QUI-0042',
    'Vaso de precipitado 250 ml',
    'Vidriería',
    'Distribuidora Andina',
    20,
    5,
    'u.',
    1500,
    2300.5,
    'Borosilicato',
  ],
  ['LAB-QUI-0043', 'Guantes de nitrilo (caja x100)', 'Descartables', '', 10, 3, 'caja', 8000, 11000, ''],
]

// otros nombres que aceptamos en el encabezado (por si el Excel ya tenía los suyos)
const SINONIMOS = {
  cod: 'codigo',
  producto: 'nombre',
  cantidad: 'stock_inicial',
  stock: 'stock_inicial',
  minimo: 'stock_minimo',
  stock_min: 'stock_minimo',
  costo: 'precio_costo',
  precio: 'precio_venta',
  venta: 'precio_venta',
  descripcion_opcional: 'descripcion',
}

const OBLIGATORIAS = ['codigo', 'nombre', 'precio_costo', 'precio_venta']

/** "Precio de venta " -> "precio_de_venta" -> "precio_venta" */
function normalizarEncabezado(texto) {
  const base = texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // saca las tildes
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .replace(/_de_/g, '_')
  return SINONIMOS[base] ?? base
}

/**
 * Lee un número escrito como en Excel: "1.500,50", "1500,5", "$ 1500" o "1500.5".
 * @returns {number | null} null si la celda está vacía, NaN si no es un número
 */
export function leerNumero(texto) {
  let t = String(texto ?? '').replace(/[$\s]/g, '')
  if (t === '') return null
  if (t.includes(',') && t.includes('.')) t = t.replace(/\./g, '').replace(',', '.')
  else if (t.includes(',')) t = t.replace(',', '.')
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN
}

/**
 * Lee el CSV completo y valida cada fila.
 * @returns {{ error: string | null, filas: { numero: number, producto: object, errores: string[] }[] }}
 */
export function leerProductosCsv(texto) {
  const filas = leerCsv(texto)
  if (filas.length < 2) return { error: 'El archivo está vacío o solo tiene el encabezado.', filas: [] }

  // 1. El encabezado: qué columna es cada cosa
  const encabezado = filas[0].map(normalizarEncabezado)
  const faltan = OBLIGATORIAS.filter((c) => !encabezado.includes(c))
  if (faltan.length) {
    return {
      error: `Faltan columnas obligatorias: ${faltan.join(', ')}. Usá la plantilla para ver el formato.`,
      filas: [],
    }
  }
  if (filas.length - 1 > MAX_FILAS) {
    return { error: `Se pueden importar hasta ${MAX_FILAS} productos por vez.`, filas: [] }
  }

  const celda = (fila, columna) => {
    const i = encabezado.indexOf(columna)
    return i === -1 ? '' : (fila[i] ?? '').trim()
  }

  // 2. Cada fila
  const codigosVistos = new Map()
  const resultado = filas.slice(1).map((fila, i) => {
    const numero = i + 2 // la fila 1 es el encabezado, como en Excel
    const errores = []

    const stockInicial = leerNumero(celda(fila, 'stock_inicial')) ?? 0
    const stockMinimo = leerNumero(celda(fila, 'stock_minimo')) ?? 0
    const costo = leerNumero(celda(fila, 'precio_costo'))
    const venta = leerNumero(celda(fila, 'precio_venta'))

    const producto = {
      codigo: celda(fila, 'codigo'),
      nombre: celda(fila, 'nombre'),
      categoria: celda(fila, 'categoria'),
      proveedor: celda(fila, 'proveedor'),
      stockInicial,
      stockMinimo,
      unidad: celda(fila, 'unidad') || 'u.',
      // si no es un número válido mostramos 0 en la vista previa (la fila igual queda con error)
      precioCosto: Number.isFinite(costo) ? costo : 0,
      precioVenta: Number.isFinite(venta) ? venta : 0,
      descripcion: celda(fila, 'descripcion') || null,
    }

    if (!producto.codigo) errores.push('Falta el código.')
    if (!producto.nombre) errores.push('Falta el nombre.')
    if (!Number.isInteger(stockInicial) || stockInicial < 0)
      errores.push('El stock inicial tiene que ser un entero, 0 o más.')
    if (!Number.isInteger(stockMinimo) || stockMinimo < 0)
      errores.push('El stock mínimo tiene que ser un entero, 0 o más.')
    if (costo === null) errores.push('Falta el precio de costo.')
    else if (!(costo >= 0)) errores.push('El precio de costo no es válido.')
    if (venta === null) errores.push('Falta el precio de venta.')
    else if (!(venta >= 0)) errores.push('El precio de venta no es válido.')

    // el código es único: si se repite dentro del mismo archivo, avisamos
    const clave = producto.codigo.toLowerCase()
    if (clave && codigosVistos.has(clave)) {
      errores.push(`Código repetido (ya está en la fila ${codigosVistos.get(clave)}).`)
    } else if (clave) {
      codigosVistos.set(clave, numero)
    }

    return { numero, producto, errores }
  })

  return { error: null, filas: resultado }
}
