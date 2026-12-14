import { cn } from 'cn'

export function Logo({ className, size = 'md' }) {
  const tamaños = { sm: 'size-7 text-xl', md: 'size-8 text-xl', lg: 'size-12 text-3xl' }
  const [icono, texto] = tamaños[size].split(' ')
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <img src="/favicon.svg" alt="" className={icono} />
      <span className={cn('font-display font-bold text-primary', texto)}>stocky</span>
    </span>
  )
}
