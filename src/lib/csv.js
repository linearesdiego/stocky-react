// Armar, leer y descargar archivos CSV, sin librerías.

/**
 * Arma un CSV que Excel en español abre bien: separador ";",
 * números con coma decimal y una marca (BOM) al principio para que respete las tildes.
 * @param {string[]} encabezados
 * @param {(string | number | null | undefined)[][]} filas
 */
export function armarCsv(encabezados, filas) {
  const celda = (valor) => {
    if (valor === null || valor === undefined) return ''
    const texto = typeof valor === 'number' ? String(valor).replace('.', ',') : String(valor)
    return /[;"\n]/.test(texto) ? `"${texto.replaceAll('"', '""')}"` : texto
  }
  const lineas = [encabezados, ...filas].map((fila) => fila.map(celda).join(';'))
  return '\uFEFF' + lineas.join('\r\n')
}

/** Hace que el navegador descargue el texto como archivo .csv */
export function descargarCsv(nombreArchivo, contenido) {
  const url = URL.createObjectURL(new Blob([contenido], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = nombreArchivo
  document.body.append(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

/** Excel en español guarda con ";" y en inglés con ",": miramos la primera línea. */
function adivinarSeparador(linea) {
  const opciones = [';', ',', '\t'].map((c) => ({ c, n: linea.split(c).length - 1 }))
  opciones.sort((a, b) => b.n - a.n)
  return opciones[0].n > 0 ? opciones[0].c : ';'
}

/**
 * Convierte el texto de un CSV en filas de celdas. Respeta las comillas:
 * "Caja, chica" es una sola celda y "" adentro es una comilla.
 * @param {string} texto
 * @returns {string[][]}
 */
export function leerCsv(texto) {
  const limpio = texto.replace(/^\uFEFF/, '')
  const separador = adivinarSeparador(limpio.split(/\r?\n/, 1)[0] ?? '')
  const filas = []
  let fila = []
  let celda = ''
  let entreComillas = false

  for (let i = 0; i < limpio.length; i++) {
    const c = limpio[i]
    if (entreComillas) {
      if (c === '"' && limpio[i + 1] === '"') {
        celda += '"'
        i++
      } else if (c === '"') entreComillas = false
      else celda += c
    } else if (c === '"') entreComillas = true
    else if (c === separador) {
      fila.push(celda)
      celda = ''
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && limpio[i + 1] === '\n') i++
      fila.push(celda)
      filas.push(fila)
      fila = []
      celda = ''
    } else celda += c
  }
  if (celda !== '' || fila.length > 0) {
    fila.push(celda)
    filas.push(fila)
  }
  // las filas vacías (por ejemplo ";;;;" al final de un Excel) no cuentan
  return filas.filter((f) => f.some((valor) => valor.trim() !== ''))
}

/**
 * Lee un archivo como texto. Si no es UTF-8 válido prueba con Windows-1252
 * (Excel en Windows a veces guarda así), para que no se rompan las tildes.
 * @param {File} archivo
 */
export async function leerArchivoTexto(archivo) {
  const bytes = await archivo.arrayBuffer()
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch {
    return new TextDecoder('windows-1252').decode(bytes)
  }
}
