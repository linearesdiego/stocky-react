const moneda = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 2,
})
const numero = new Intl.NumberFormat('es-AR')
const fechaHora = new Intl.DateTimeFormat('es-AR', { dateStyle: 'short', timeStyle: 'short' })

export const formatearMoneda = (valor) => (valor == null ? '—' : moneda.format(valor))
export const formatearNumero = (valor) => (valor == null ? '—' : numero.format(valor))
export const formatearFecha = (iso) => (iso ? fechaHora.format(new Date(iso)) : '—')
export const formatearPorcentaje = (valor) => (valor == null ? '—' : `${valor.toFixed(0)} %`)
