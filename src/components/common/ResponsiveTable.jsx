import { cn } from 'cn'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'

/** Desde qué ancho se ve la tabla; por debajo se ve como lista de cards. */
const BREAKPOINTS = {
  sm: { tabla: 'hidden sm:block', cards: 'sm:hidden' },
  md: { tabla: 'hidden md:block', cards: 'md:hidden' },
  lg: { tabla: 'hidden lg:block', cards: 'lg:hidden' },
}

const leerClase = (valor, item) => (typeof valor === 'function' ? valor(item) : valor)

/**
 * @typedef {object} Columna
 * @property {string} id
 * @property {import('react').ReactNode} header   título de la columna (y etiqueta en la card)
 * @property {(item: any) => import('react').ReactNode} cell   contenido de la celda
 * @property {(item: any) => import('react').ReactNode} [cardCell]   contenido distinto para la card
 * @property {string} [className]       clases de la celda (<td>)
 * @property {string} [headClassName]   clases del encabezado (<th>)
 * @property {string} [cardLabel]       etiqueta en la card si `header` no es texto
 * @property {'titulo' | 'acciones' | 'campo' | 'ancho' | false} [card]
 *   dónde va en la card: título arriba, acciones arriba a la derecha, campo en la grilla
 *   (por defecto), campo a todo el ancho (van al final) o no se muestra.
 */

/**
 * Tabla en pantallas anchas y cards en celulares, a partir de las mismas columnas.
 * Al imprimir siempre sale la tabla.
 *
 * @param {{
 *   items: any[],
 *   columns: (Columna | false | null | undefined)[],
 *   getKey?: (item: any) => string | number,
 *   rowClassName?: string | ((item: any) => string),
 *   breakpoint?: 'sm' | 'md' | 'lg',
 *   label?: string,
 * }} props
 */
export function ResponsiveTable({
  items,
  columns,
  getKey = (item) => item.id,
  rowClassName,
  breakpoint = 'md',
  label,
}) {
  const columnas = columns.filter(Boolean)
  const clases = BREAKPOINTS[breakpoint]

  return (
    <>
      <div className={cn('rounded-lg border bg-card print:block', clases.tabla)}>
        <Table aria-label={label}>
          <TableHeader>
            <TableRow>
              {columnas.map((c) => (
                <TableHead key={c.id} className={c.headClassName}>
                  {c.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={getKey(item)} className={leerClase(rowClassName, item)}>
                {columnas.map((c) => (
                  <TableCell key={c.id} className={c.className}>
                    {c.cell(item)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ul className={cn('grid gap-3 print:hidden', clases.cards)} aria-label={label}>
        {items.map((item) => (
          <ItemCard
            key={getKey(item)}
            item={item}
            columnas={columnas}
            className={leerClase(rowClassName, item)}
          />
        ))}
      </ul>
    </>
  )
}

function ItemCard({ item, columnas, className }) {
  const contenido = (c) => (c.cardCell ?? c.cell)(item)
  const titulos = columnas.filter((c) => c.card === 'titulo')
  const acciones = columnas.filter((c) => c.card === 'acciones')
  // los campos a todo el ancho van al final, para que la grilla de dos columnas no quede con huecos
  const campos = [
    ...columnas.filter((c) => c.card === undefined || c.card === 'campo'),
    ...columnas.filter((c) => c.card === 'ancho'),
  ]

  return (
    <li className={cn('rounded-lg border bg-card p-4 text-sm', className)}>
      {(titulos.length > 0 || acciones.length > 0) && (
        <div className="flex items-start justify-between gap-3">
          <div className="grid min-w-0 flex-1 gap-1">
            {titulos.map((c) => (
              <div key={c.id} className="min-w-0">
                {contenido(c)}
              </div>
            ))}
          </div>
          {acciones.map((c) => (
            <div key={c.id} className="-mt-1 -mr-2 shrink-0">
              {contenido(c)}
            </div>
          ))}
        </div>
      )}
      {campos.length > 0 && (
        <dl
          className={cn(
            'grid grid-cols-2 gap-x-4 gap-y-3',
            (titulos.length > 0 || acciones.length > 0) && 'mt-3 border-t pt-3',
          )}
        >
          {campos.map((c) => (
            <div key={c.id} className={cn('min-w-0', c.card === 'ancho' && 'col-span-2')}>
              <dt className="text-xs text-muted-foreground">{c.cardLabel ?? c.header}</dt>
              <dd className="mt-0.5 break-words">{contenido(c)}</dd>
            </div>
          ))}
        </dl>
      )}
    </li>
  )
}
