import { apiClient, DEVOLVER_FILA } from '@/lib/axios.js'
import { AppError, PermissionError } from '@/lib/errors.js'
import { armarCsv, descargarCsv } from '@/lib/csv.js'
import { esAdmin } from '@/modules/auth/utils/usuario.rules.js'
import { COLUMNAS, EJEMPLOS, leerProductosCsv } from '../utils/importar.rules.js'

/** "a,b" -> '("a","b")' para los filtros in.(...) de PostgREST */
const listaIn = (valores) => `(${valores.map((v) => `"${v.replaceAll('"', '\\"')}"`).join(',')})`

/**
 * Devuelve un Map "nombre en minúsculas" -> id, creando los que no existen.
 * Sirve para categorías y para proveedores (las dos tablas tienen "nombre").
 */
async function buscarOCrear(tabla, nombres) {
  const { data: existentes } = await apiClient.get(`/${tabla}`, { params: { select: 'id,nombre' } })
  const mapa = new Map(existentes.map((f) => [f.nombre.trim().toLowerCase(), f.id]))

  // los que faltan, sin repetidos y respetando cómo estaban escritos en el CSV
  const faltan = new Map()
  for (const nombre of nombres) {
    const clave = nombre.trim().toLowerCase()
    if (clave && !mapa.has(clave)) faltan.set(clave, nombre.trim())
  }

  if (faltan.size) {
    const { data: creados } = await apiClient.post(
      `/${tabla}`,
      [...faltan.values()].map((nombre) => ({ nombre })),
      { params: { select: 'id,nombre' }, headers: DEVOLVER_FILA },
    )
    for (const f of creados) mapa.set(f.nombre.trim().toLowerCase(), f.id)
  }
  return mapa
}

export const importarService = {
  descargarPlantilla() {
    descargarCsv('plantilla_productos.csv', armarCsv(COLUMNAS, EJEMPLOS))
  },

  /**
   * Importa las filas válidas del CSV. Los códigos que ya existen se saltean;
   * las categorías y proveedores que no existen se crean.
   * @returns {Promise<{ importados: number, salteados: string[] }>}
   */
  async importar(texto, { usuario }) {
    if (!esAdmin(usuario)) throw new PermissionError('Solo el administrador puede importar productos.')

    // se vuelve a validar acá: nunca confiamos solo en lo que mostró la vista previa
    const { error, filas } = leerProductosCsv(texto)
    if (error) throw new AppError(error)
    const validas = filas.filter((f) => f.errores.length === 0).map((f) => f.producto)
    if (!validas.length) throw new AppError('No hay filas válidas para importar.')

    // 1. Los códigos que ya existen se saltean (el código es único)
    const { data: existentes } = await apiClient.get('/productos', {
      params: { select: 'codigo', codigo: `in.${listaIn(validas.map((p) => p.codigo))}` },
    })
    const yaEstan = new Set(existentes.map((p) => p.codigo.toLowerCase()))
    const nuevos = validas.filter((p) => !yaEstan.has(p.codigo.toLowerCase()))
    const salteados = validas.filter((p) => yaEstan.has(p.codigo.toLowerCase())).map((p) => p.codigo)
    if (!nuevos.length) return { importados: 0, salteados }

    // 2. Categorías y proveedores por nombre (sin importar mayúsculas)
    const categorias = await buscarOCrear(
      'categorias',
      nuevos.map((p) => p.categoria),
    )
    const proveedores = await buscarOCrear(
      'proveedores',
      nuevos.map((p) => p.proveedor),
    )

    // 3. Todos los productos de una, con stock 0
    let insertados
    try {
      const { data } = await apiClient.post(
        '/productos',
        nuevos.map((p) => ({
          codigo: p.codigo,
          nombre: p.nombre,
          categoria_id: categorias.get(p.categoria.toLowerCase()) ?? null,
          proveedor_id: proveedores.get(p.proveedor.toLowerCase()) ?? null,
          cantidad: 0,
          stock_minimo: p.stockMinimo,
          unidad: p.unidad,
          precio_costo: p.precioCosto,
          precio_venta: p.precioVenta,
          descripcion: p.descripcion,
        })),
        { params: { select: 'id,codigo' }, headers: DEVOLVER_FILA },
      )
      insertados = data
    } catch (e) {
      throw new AppError(`No se pudieron guardar los productos. No se importó ninguno. (${e.message})`)
    }

    // 4. El stock inicial de cada uno entra como ajuste "inicial", igual que al crear uno a mano
    const idPorCodigo = new Map(insertados.map((p) => [p.codigo, p.id]))
    const ajustes = nuevos
      .filter((p) => p.stockInicial > 0)
      .map((p) => ({
        producto_id: idPorCodigo.get(p.codigo),
        tipo: 'ajuste',
        motivo: 'inicial',
        cantidad: p.stockInicial,
      }))
    if (ajustes.length) {
      try {
        await apiClient.post('/movimientos', ajustes)
      } catch {
        throw new AppError(
          `Se importaron ${nuevos.length} productos, pero no se pudo cargar su stock inicial.`,
        )
      }
    }

    return { importados: nuevos.length, salteados }
  },
}
