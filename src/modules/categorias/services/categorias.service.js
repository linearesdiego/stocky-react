import { apiClient, DEVOLVER_FILA } from '@/lib/axios.js'
import { PermissionError, ValidationError } from '@/lib/errors.js'
import { esAdmin } from '@/modules/auth/utils/usuario.rules.js'
import { normalizarCategoria, validarCategoria } from '../utils/categoria.rules.js'
import { categoriaFromApi } from '../utils/categoria.mapper.js'

const SELECT = 'id,nombre,descripcion,productos(count)'

function soloAdmin(usuario) {
  if (!esAdmin(usuario)) throw new PermissionError('Solo el administrador puede modificar categorías.')
}

async function guardar(peticion) {
  try {
    const { data } = await peticion()
    if (!data.length) throw new PermissionError('La categoría no existe o no tenés permiso.')
    return categoriaFromApi(data[0])
  } catch (error) {
    if (error.code === 'duplicado')
      throw new ValidationError({ nombre: 'Ya existe una categoría con ese nombre.' })
    throw error
  }
}

export const categoriasService = {
  async listar() {
    const { data } = await apiClient.get('/categorias', { params: { select: SELECT, order: 'nombre.asc' } })
    return data.map(categoriaFromApi)
  },

  crear(datos, { usuario }) {
    soloAdmin(usuario)
    const errores = validarCategoria(datos)
    if (Object.keys(errores).length) throw new ValidationError(errores)
    return guardar(() =>
      apiClient.post('/categorias', normalizarCategoria(datos), {
        params: { select: SELECT },
        headers: DEVOLVER_FILA,
      }),
    )
  },

  editar(id, datos, { usuario }) {
    soloAdmin(usuario)
    const errores = validarCategoria(datos)
    if (Object.keys(errores).length) throw new ValidationError(errores)
    return guardar(() =>
      apiClient.patch('/categorias', normalizarCategoria(datos), {
        params: { id: `eq.${id}`, select: SELECT },
        headers: DEVOLVER_FILA,
      }),
    )
  },

  /** Los productos de la categoría quedan "sin categoría" (on delete set null). */
  async eliminar(id, { usuario }) {
    soloAdmin(usuario)
    const { data } = await apiClient.delete('/categorias', {
      params: { id: `eq.${id}`, select: 'id' },
      headers: DEVOLVER_FILA,
    })
    if (!data.length) throw new PermissionError('La categoría no existe o no tenés permiso.')
  },
}
