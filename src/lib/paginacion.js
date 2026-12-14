/** Recorta una lista ya cargada a la página pedida. */
export function paginar(lista, pagina, porPagina) {
  const totalPaginas = Math.max(1, Math.ceil(lista.length / porPagina))
  const actual = Math.min(Math.max(1, pagina), totalPaginas)
  const desde = (actual - 1) * porPagina
  return { items: lista.slice(desde, desde + porPagina), pagina: actual, totalPaginas, total: lista.length }
}

/** offset y limit para pedirle una página a la API. */
export function rangoDePagina(pagina, porPagina) {
  return { offset: (Math.max(1, pagina) - 1) * porPagina, limit: porPagina }
}
