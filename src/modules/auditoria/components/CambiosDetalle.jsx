import { ArrowRightIcon } from 'lucide-react'
import { CAMPO_PRODUCTO_LABEL } from '../utils/auditoria.constants.js'
import { formatearMoneda } from '@/lib/format.js'

/**
 * Muestra "Precio de venta: $1.000 → $1.200" para cada campo que cambió.
 * `nombres` traduce ids de categoría/proveedor a su nombre.
 */
export function CambiosDetalle({ cambios, nombres }) {
  const campos = Object.entries(cambios ?? {})
  if (!campos.length) return <span className="text-sm text-muted-foreground">—</span>

  const mostrar = (campo, valor) => {
    if (valor == null || valor === '') return 'vacío'
    if (campo === 'precio_costo' || campo === 'precio_venta') return formatearMoneda(Number(valor))
    if (campo === 'categoria_id') return nombres.categorias.get(valor) ?? `#${valor}`
    if (campo === 'proveedor_id') return nombres.proveedores.get(valor) ?? `#${valor}`
    return String(valor)
  }

  return (
    <ul className="grid gap-1 text-sm">
      {campos.map(([campo, { antes, despues }]) => (
        <li key={campo} className="flex flex-wrap items-center gap-1.5">
          <span className="text-muted-foreground">{CAMPO_PRODUCTO_LABEL[campo] ?? campo}:</span>
          <span className="line-through decoration-destructive/60">{mostrar(campo, antes)}</span>
          <ArrowRightIcon className="size-3 text-muted-foreground" aria-hidden="true" />
          <span className="font-medium">{mostrar(campo, despues)}</span>
        </li>
      ))}
    </ul>
  )
}
