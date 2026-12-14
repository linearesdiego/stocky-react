/** Variables de entorno (archivo .env en la raíz del proyecto). */
export const env = Object.freeze({
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL ?? '',
  supabaseKey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '',
})

export const envConfigurado = Boolean(env.supabaseUrl && env.supabaseKey)
