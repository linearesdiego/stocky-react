import { apiClient, DEVOLVER_FILA } from '@/lib/axios.js'
import { PermissionError, ValidationError } from '@/lib/errors.js'
import { esAdmin } from '@/modules/auth/utils/usuario.rules.js'
import { normalizarProveedor, validarProveedor } from '../utils/proveedor.rules.js'
import { proveedorFromApi } from '../utils/proveedor.mapper.js'

const SELECT = 'id,nombre,cuit,telefono,email,direccion,productos(count)'

function soloAdmin(usuario) {
  if (!esAdmin(usuario)) throw new PermissionError('Solo el administrador puede modificar proveedores.')
}

function validar(datos) {
  const errores = validarProveedor(datos)
  if (Object.keys(errores).length) throw new ValidationError(errores)
}

async function guardar(peticion) {
  try {
    const { data } = await peticion()
    if (!data.length) throw new PermissionError('El proveedor no existe o no tenés permiso.')
    return proveedorFromApi(data[0])
  } catch (error) {
    // el único campo único de proveedores es el CUIT
    if (error.code === 'duplicado') throw new ValidationError({ cuit: 'Ya hay un proveedor con ese CUIT.' })
    throw error
  }
}

export const proveedoresService = {
  async listar() {
    const { data } = await apiClient.get('/proveedores', { params: { select: SELECT, order: 'nombre.asc' } })
    return data.map(proveedorFromApi)
  },

  crear(datos, { usuario }) {
    soloAdmin(usuario)
    validar(datos)
    return guardar(() =>
      apiClient.post('/proveedores', normalizarProveedor(datos), {
        params: { select: SELECT },
        headers: DEVOLVER_FILA,
      }),
    )
  },

  editar(id, datos, { usuario }) {
    soloAdmin(usuario)
    validar(datos)
    return guardar(() =>
      apiClient.patch('/proveedores', normalizarProveedor(datos), {
        params: { id: `eq.${id}`, select: SELECT },
        headers: DEVOLVER_FILA,
      }),
    )
  },

  /** Los productos del proveedor quedan "sin proveedor" (on delete set null). */
  async eliminar(id, { usuario }) {
    soloAdmin(usuario)
    const { data } = await apiClient.delete('/proveedores', {
      params: { id: `eq.${id}`, select: 'id' },
      headers: DEVOLVER_FILA,
    })
    if (!data.length) throw new PermissionError('El proveedor no existe o no tenés permiso.')
  },
}
