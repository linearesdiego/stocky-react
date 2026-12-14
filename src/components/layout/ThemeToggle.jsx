import { MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme.js'
import { Button } from '@/components/ui/button.jsx'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const oscuro = theme !== 'light'
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(oscuro ? 'light' : 'dark')}
      aria-label={oscuro ? 'Pasar a tema claro' : 'Pasar a tema oscuro'}
    >
      {oscuro ? <SunIcon /> : <MoonIcon />}
    </Button>
  )
}
