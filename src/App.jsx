import { AppProviders } from '@/providers/AppProviders.jsx'
import { AppRouter } from '@/router/AppRouter.jsx'

export function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  )
}
