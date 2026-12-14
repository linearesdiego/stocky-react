import { PageHeader } from '@/components/common/PageHeader.jsx'
import { AsyncContent } from '@/components/common/AsyncContent.jsx'
import { useAuth } from '@/modules/auth/hooks/useAuth.js'
import { useDashboard } from '../hooks/useDashboard.js'
import { DashboardAdmin } from '../components/DashboardAdmin.jsx'
import { DashboardEmpleado } from '../components/DashboardEmpleado.jsx'

export function DashboardPage() {
  const { esAdmin } = useAuth()
  const { datos, cargando, error, recargar, cambiarRango, descargarVentas, descargarStock } = useDashboard()

  return (
    <>
      <PageHeader title="Inicio" description="Un resumen de cómo está el stock." />
      <AsyncContent cargando={cargando} error={error} onRetry={recargar}>
        {datos &&
          (esAdmin && datos.reporte ? (
            <DashboardAdmin
              datos={datos}
              onCambiarRango={cambiarRango}
              onDescargarVentas={descargarVentas}
              onDescargarStock={descargarStock}
            />
          ) : (
            <DashboardEmpleado datos={datos} />
          ))}
      </AsyncContent>
    </>
  )
}
