import axios from 'axios'
import { env } from '@/lib/env.js'
import { supabase } from '@/lib/supabase.js'
import { toAppError } from '@/lib/toAppError.js'

/**
 * Cliente axios apuntado a la API REST de Supabase (PostgREST).
 * Cada pedido sale con la apikey y el token del usuario logueado,
 * así las reglas de seguridad (RLS) de la base se aplican igual.
 */
export const apiClient = axios.create({
  baseURL: `${env.supabaseUrl}/rest/v1`,
  headers: {
    apikey: env.supabaseKey,
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use(async (config) => {
  const { data } = (await supabase?.auth.getSession()) ?? { data: {} }
  const token = data?.session?.access_token ?? env.supabaseKey
  config.headers.Authorization = `Bearer ${token}`
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(toAppError(error)),
)

/** Header para que PostgREST devuelva la fila creada o modificada. */
export const DEVOLVER_FILA = { Prefer: 'return=representation' }

/** Header para que PostgREST también diga el total de filas (en content-range), para paginar. */
export const CONTAR_FILAS = { Prefer: 'count=exact' }

/** "0-9/57" -> 57 */
export function leerTotal(response) {
  const rango = response.headers['content-range'] ?? ''
  const total = Number(rango.split('/')[1])
  return Number.isFinite(total) ? total : response.data.length
}
