import { PackageOpenIcon } from 'lucide-react'

export function EmptyState({ icon: Icono = PackageOpenIcon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-6 py-14 text-center">
      <Icono className="size-10 text-muted-foreground" aria-hidden="true" />
      <p className="font-display text-lg font-semibold">{title}</p>
      {description && <p className="max-w-md text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
