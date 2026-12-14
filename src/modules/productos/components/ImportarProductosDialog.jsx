import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { DownloadIcon } from 'lucide-react'
import { cn } from 'cn'
import { leerArchivoTexto } from '@/lib/csv.js'
import { formatearMoneda } from '@/lib/format.js'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { Button } from '@/components/ui/button.jsx'
import { Label } from '@/components/ui/label.jsx'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog.jsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'
import { Spinner } from '@/components/common/Spinner.jsx'
import { leerProductosCsv } from '../utils/importar.rules.js'
import { importarService } from '../services/importar.service.js'

/** Importar productos desde un CSV: plantilla, elegir archivo, vista previa y guardar. */
export function ImportarProductosDialog({ open, onOpenChange, onImportado }) {
  const { usuario } = useAuth()
  const [archivo, setArchivo] = useState({ nombre: '', texto: '' })
  const [mensaje, setMensaje] = useState('')
  const [guardando, setGuardando] = useState(false)

  // la vista previa usa las mismas reglas que el guardado
  const lectura = useMemo(() => (archivo.texto ? leerProductosCsv(archivo.texto) : null), [archivo.texto])
  const validas = lectura?.filas.filter((f) => !f.errores.length).length ?? 0
  const conErrores = (lectura?.filas.length ?? 0) - validas

  function cambiarApertura(abierto) {
    if (guardando) return
    if (!abierto) {
      setArchivo({ nombre: '', texto: '' })
      setMensaje('')
    }
    onOpenChange(abierto)
  }

  async function elegirArchivo(e) {
    const elegido = e.target.files?.[0]
    setMensaje('')
    if (!elegido) return setArchivo({ nombre: '', texto: '' })
    setArchivo({ nombre: elegido.name, texto: await leerArchivoTexto(elegido) })
  }

  async function importar() {
    setGuardando(true)
    setMensaje('')
    try {
      const { importados, salteados } = await importarService.importar(archivo.texto, { usuario })
      if (importados) toast.success(`Se importaron ${importados} productos.`)
      if (salteados.length) {
        const lista = salteados.slice(0, 5).join(', ') + (salteados.length > 5 ? '…' : '')
        toast.warning(`${salteados.length} ya existían y se saltearon: ${lista}`)
      }
      onImportado?.()
      setGuardando(false)
      cambiarApertura(false)
    } catch (error) {
      setMensaje(error.message)
      setGuardando(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={cambiarApertura}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Importar productos</DialogTitle>
          <DialogDescription>
            Completá la plantilla en Excel, guardala como CSV y subila. Antes de guardar vas a ver una vista
            previa.
          </DialogDescription>
        </DialogHeader>

        <div className="grid min-w-0 gap-4">
          {/* paso 1: la plantilla */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/40 px-4 py-3 text-sm">
            <span className="text-muted-foreground">
              Columnas obligatorias: código, nombre, precio de costo y precio de venta.
            </span>
            <Button variant="outline" size="sm" onClick={() => importarService.descargarPlantilla()}>
              <DownloadIcon /> Descargar plantilla
            </Button>
          </div>

          {/* paso 2: elegir el archivo */}
          <div className="grid gap-2">
            <Label htmlFor="archivo-csv">Archivo CSV</Label>
            <input
              id="archivo-csv"
              type="file"
              accept=".csv,text/csv"
              onChange={elegirArchivo}
              className="text-sm file:mr-3 file:rounded-md file:border file:border-input file:bg-transparent file:px-3 file:py-1.5 file:text-sm file:text-foreground"
            />
          </div>

          {mensaje && (
            <p className="text-sm text-destructive" role="alert">
              {mensaje}
            </p>
          )}

          {/* paso 3: vista previa */}
          {lectura?.error && (
            <p
              className="rounded-lg border border-destructive/40 px-4 py-3 text-sm text-destructive"
              role="alert"
            >
              {lectura.error}
            </p>
          )}
          {lectura && !lectura.error && (
            <>
              <p className="text-sm">
                <span className="font-medium">{archivo.nombre}</span>:{' '}
                <span className="text-success">{validas} listos para importar</span>
                {conErrores > 0 && (
                  <>
                    {' · '}
                    <span className="text-destructive">{conErrores} con errores (no se van a importar)</span>
                  </>
                )}
              </p>
              <div className="max-h-80 overflow-auto rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fila</TableHead>
                      <TableHead>Producto</TableHead>
                      <TableHead>Categoría</TableHead>
                      <TableHead>Proveedor</TableHead>
                      <TableHead className="text-right">Stock</TableHead>
                      <TableHead className="text-right">Costo</TableHead>
                      <TableHead className="text-right">Venta</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lectura.filas.map(({ numero, producto, errores }) => (
                      <TableRow key={numero} className={cn(errores.length && 'bg-destructive/10')}>
                        <TableCell className="text-muted-foreground tabular-nums">{numero}</TableCell>
                        <TableCell>
                          <div className="font-medium">{producto.nombre || '—'}</div>
                          <div className="font-mono text-xs text-muted-foreground">
                            {producto.codigo || '—'}
                          </div>
                          {errores.map((e) => (
                            <div key={e} className="text-xs text-destructive">
                              {e}
                            </div>
                          ))}
                        </TableCell>
                        <TableCell>{producto.categoria || '—'}</TableCell>
                        <TableCell>{producto.proveedor || '—'}</TableCell>
                        <TableCell className="text-right tabular-nums">
                          {producto.stockInicial} {producto.unidad}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatearMoneda(producto.precioCosto)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatearMoneda(producto.precioVenta)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <p className="text-xs text-muted-foreground">
                Las categorías y proveedores que no existen se crean solos. Los códigos que ya están cargados
                se saltean.
              </p>
            </>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => cambiarApertura(false)} disabled={guardando}>
            Cancelar
          </Button>
          <Button onClick={importar} disabled={guardando || !validas}>
            {guardando && <Spinner />}
            {guardando ? 'Importando…' : validas ? `Importar ${validas} productos` : 'Importar'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
