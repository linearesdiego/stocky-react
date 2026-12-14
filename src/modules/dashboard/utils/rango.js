// El período del reporte: ?desde=2026-12-01&hasta=2026-12-10 (por defecto, los últimos 14 días)

export const MAX_DIAS = 92 // más que esto el gráfico deja de leerse bien
const DIAS_POR_DEFECTO = 14
const MS_DIA = 86_400_000

/** Fecha -> "2026-12-10" en hora local (para los inputs y para agrupar por día). */
export function claveDia(fecha) {
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')
  return `${fecha.getFullYear()}-${mes}-${dia}`
}

/** "2026-12-10" -> Date a las 00:00 de ese día, o null si no es una fecha. */
function leerFecha(texto) {
  if (!texto || !/^\d{4}-\d{2}-\d{2}$/.test(texto)) return null
  const [a, m, d] = texto.split('-').map(Number)
  const fecha = new Date(a, m - 1, d)
  return Number.isNaN(fecha.getTime()) ? null : fecha
}

/** "2026-12-10" -> "10/12/2026" */
export const fechaLegible = (clave) => clave.split('-').reverse().join('/')

/** "2026-12-10" -> "10/12" (armada a mano para que no la corra el huso horario) */
export const fechaCorta = (clave) => `${clave.slice(8, 10)}/${clave.slice(5, 7)}`

/**
 * Normaliza el período: sin fechas usa los últimos 14 días, si están al revés
 * las da vuelta y si pasa de MAX_DIAS lo recorta desde el final.
 * @param {{ desde?: string, hasta?: string }} textos
 */
export function leerRango({ desde: textoDesde, hasta: textoHasta } = {}) {
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)

  let hasta = leerFecha(textoHasta) ?? hoy
  let desde = leerFecha(textoDesde)
  if (!desde) {
    desde = new Date(hasta)
    desde.setDate(hasta.getDate() - (DIAS_POR_DEFECTO - 1))
  }
  if (desde > hasta) [desde, hasta] = [hasta, desde]

  if (Math.round((hasta - desde) / MS_DIA) + 1 > MAX_DIAS) {
    desde = new Date(hasta)
    desde.setDate(hasta.getDate() - (MAX_DIAS - 1))
  }

  // para la consulta: hasta el final del día "hasta" (las 00:00 del día siguiente, sin incluirlo)
  const finExclusivo = new Date(hasta)
  finExclusivo.setDate(hasta.getDate() + 1)

  return {
    desde,
    hasta,
    finExclusivo,
    desdeTexto: claveDia(desde),
    hastaTexto: claveDia(hasta),
    dias: Math.round((hasta - desde) / MS_DIA) + 1,
  }
}

/** Los últimos N días hasta hoy, como textos para la URL. */
export function ultimosDias(dias) {
  const hoy = new Date()
  const inicio = new Date()
  inicio.setDate(hoy.getDate() - (dias - 1))
  return { desde: claveDia(inicio), hasta: claveDia(hoy) }
}
