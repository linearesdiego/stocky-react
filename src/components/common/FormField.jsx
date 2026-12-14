import { cn } from 'cn'
import { Label } from '@/components/ui/label.jsx'

/**
 * Label + control + mensaje de error, con los ids de accesibilidad conectados.
 * Las ayudas van como placeholder del input, no debajo.
 */
export function FormField({ id, label, error, className, children }) {
  return (
    <div className={cn('grid gap-2', className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

/** Props para que el input quede marcado cuando tiene error. */
export function campoInvalido(id, error) {
  return error ? { 'aria-invalid': true, 'aria-describedby': `${id}-error` } : {}
}
