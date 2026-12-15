import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'

/** Filtro de opciones excluyentes (Todos / Ventas / Compras...). */
export function SegmentedFilter({ value, onChange, opciones, label }) {
  return (
    <Tabs value={value} onValueChange={onChange} aria-label={label}>
      <TabsList className="h-auto w-full flex-wrap group-data-[orientation=horizontal]/tabs:h-auto sm:w-fit">
        {opciones.map((o) => (
          <TabsTrigger key={o.value} value={o.value}>
            {o.label}
            {o.count != null && <span className="ml-1 text-xs text-muted-foreground">{o.count}</span>}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}
