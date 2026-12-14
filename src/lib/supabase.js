import { createClient } from '@supabase/supabase-js'
import { env, envConfigurado } from '@/lib/env.js'

/**
 * Cliente de Supabase. Se usa solo para la autenticación (login, sesión,
 * renovar el token). Los datos se piden con axios a la API REST.
 */
export const supabase = envConfigurado
  ? createClient(env.supabaseUrl, env.supabaseKey, {
      auth: { persistSession: true, autoRefreshToken: true },
    })
  : null
