import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'

const NINGUNO = '__ninguno__'

/**
 * Select de shadcn para una lista de opciones { value, label }.
 * Si se pasa `vacio`, agrega una opción para dejarlo sin valor (value = null).
 */
export function OpcionSelect({
  id,
  value,
  onChange,
  opciones,
  placeholder = 'Elegí una opción',
  vacio,
  disabled,
  invalid,
}) {
  const valor = value == null || value === '' ? (vacio ? NINGUNO : undefined) : String(value)
  return (
    <Select value={valor} onValueChange={(v) => onChange(v === NINGUNO ? null : v)} disabled={disabled}>
      <SelectTrigger id={id} className="w-full" aria-invalid={invalid || undefined}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {vacio && <SelectItem value={NINGUNO}>{vacio}</SelectItem>}
        {opciones.map((o) => (
          <SelectItem key={o.value} value={String(o.value)} disabled={o.disabled}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
