import { Toaster } from '@/components/ui/sonner.jsx'
import { AuthProvider } from '@/modules/auth/context/AuthProvider.jsx'
import { ThemeProvider } from '@/providers/ThemeProvider.jsx'

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        {children}
        <Toaster richColors position="top-right" />
      </AuthProvider>
    </ThemeProvider>
  )
}
