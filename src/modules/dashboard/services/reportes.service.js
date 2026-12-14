import { armarCsv, descargarCsv } from '@/lib/csv.js'
import { PermissionError } from '@/lib/errors.js'
import { apiClient } from '@/lib/axios.js'
import { esAdmin } from '@/modules/auth/utils/usuario.rules.js'
import { productoFromApi } from '@/modules/productos/utils/producto.mapper.js'
import { ESTADO_STOCK_LABEL, calcularEstadoStock } from '@/modules/productos/utils/producto.rules.js'
import { nombreVisible } from '@/modules/auth/utils/usuario.rules.js'
import { claveDia } from '../utils/rango.js'
import { traerVentas } from './dashboard.service.js'

const fechaHora = new Intl.DateTimeFormat('es-AR', { dateStyle: 'short', timeStyle: 'short' })

function soloAdmin(usuario) {
  if (!esAdmin(usuario)) throw new PermissionError('Solo el administrador puede descargar reportes.')
}

/** Descargas CSV del dashboard (se arman en el navegador con los datos de la API). */
export const reportesService = {
  async descargarVentas({ usuario, rango }) {
    soloAdmin(usuario)
    const ventas = await traerVentas(
      rango,
      'cantidad,precio_unitario,costo_unitario,nota,created_at,producto:productos(codigo,nombre),usuario:perfiles(nombre,email)',
    )
    const csv = armarCsv(
      [
        'Fecha',
        'Código',
        'Producto',
        'Cantidad',
        'Precio unitario',
        'Total',
        'Costo total',
        'Ganancia',
        'Registró',
        'Nota',
      ],
      ventas.map((v) => {
        const total = v.cantidad * (v.precioUnitario ?? 0)
        const costo = v.cantidad * (v.costoUnitario ?? 0)
        return [
          fechaHora.format(new Date(v.createdAt)),
          v.producto?.codigo ?? '',
          v.producto?.nombre ?? 'Producto eliminado',
          v.cantidad,
          v.precioUnitario,
          total,
          costo,
          total - costo,
          v.usuario ? nombreVisible(v.usuario) : '',
          v.nota,
        ]
      }),
    )
    descargarCsv(`ventas_${rango.desdeTexto}_a_${rango.hastaTexto}.csv`, csv)
  },

  async descargarStock({ usuario }) {
    soloAdmin(usuario)
    const { data } = await apiClient.get('/productos', {
      params: {
        select: '*,categoria:categorias(id,nombre),proveedor:proveedores(id,nombre)',
        order: 'nombre.asc',
      },
    })
    const csv = armarCsv(
      [
        'Código',
        'Producto',
        'Categoría',
        'Proveedor',
        'Cantidad',
        'Unidad',
        'Mínimo',
        'Estado',
        'Precio costo',
        'Precio venta',
        'Valor a costo',
        'Valor a venta',
      ],
      data
        .map(productoFromApi)
        .map((p) => [
          p.codigo,
          p.nombre,
          p.categoria ?? '',
          p.proveedor ?? '',
          p.cantidad,
          p.unidad,
          p.stockMinimo,
          ESTADO_STOCK_LABEL[calcularEstadoStock(p)],
          p.precioCosto,
          p.precioVenta,
          p.cantidad * p.precioCosto,
          p.cantidad * p.precioVenta,
        ]),
    )
    descargarCsv(`stock_${claveDia(new Date())}.csv`, csv)
  },
}
