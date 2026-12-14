# Stocky (React)

Sistema de stock para la facultad. Es el mismo Stocky de la versión SvelteKit (`../frontend/stocky`, que queda intacta), pasado a:

- **React 19** + **Vite** (JavaScript, sin TypeScript)
- **Tailwind CSS v4** + **shadcn/ui** (componentes en `src/presentation/components/ui`)
- **axios** para la API REST de Supabase y **supabase-js** solo para el login y la sesión
- **React Router** para las rutas

Usa la misma base de Supabase (scripts en `../stocky/supabase/`).

## Cómo correrlo

```bash
npm install
cp .env.example .env   # completá VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY
npm run dev
```

Otros comandos: `npm run build` (compila a `dist/`), `npm run preview`, `npm run format`.

## Qué hace

| Pantalla | Quién | Qué |
| --- | --- | --- |
| Login | todos | Email y contraseña de Supabase Auth |
| Inicio (dashboard) | todos | Productos, stock bajo y sin stock, y la lista de los que están en el mínimo |
| | admin | Reporte por fechas (últimos 7/30/90 días o un rango, máximo 92 días): vendido, ganancia, inventario a costo y a venta, gráfico de ventas por día, más vendidos, exportar ventas y stock a CSV, imprimir o guardar en PDF |
| Ventas y compras | todos | Historial paginado con filtro por tipo y producto, y registro de ventas |
| | admin | Compras y ajustes (rotura, vencimiento, conteo) |
| Productos | todos | Lista paginada con búsqueda, filtro por estado (en stock / stock bajo / sin stock) y resumen del inventario |
| | admin | Alta (con stock inicial), edición y baja; importar desde CSV con plantilla y vista previa |
| Categorías | todos | Lista con buscador y cantidad de productos |
| | admin | Alta, edición y baja |
| Proveedores | todos | Lista con CUIT y contacto |
| | admin | Alta, edición y baja |
| Usuarios | admin | Crear usuarios (nombre, email, contraseña y rol) y cambiar el rol de los demás |
| Auditoría | admin | Quién creó, editó o borró cada producto y qué cambió, con buscador y paginación |

Los filtros, la búsqueda, la página y el período del reporte quedan en la URL (`?q=…&pagina=2`, `?desde=…&hasta=…`), así se pueden recargar y compartir.
Los CSV se arman en el navegador con `;` y coma decimal, para que Excel en español los abra bien. Al importar se aceptan `;`, `,` o tabulación, y archivos en UTF-8 o Windows-1252.

Las reglas se validan en el front (para avisar rápido) y otra vez en la base con RLS y triggers.

### Crear usuarios

Se usa `signUp` de Supabase con un cliente aparte (no pisa la sesión del admin). La base le crea el perfil como empleado y, si se eligió admin, se le cambia el rol con `cambiar_rol`.
En tu proyecto de Supabase está activado "Confirm email": la persona nueva recibe un mail y tiene que confirmarlo antes de poder entrar. Si no querés eso, desactivalo en Authentication > Sign In / Providers > Email > "Confirm email".

## Estructura (por módulos)

Cada funcionalidad es un **módulo** en `src/modules/` y adentro tiene todo lo suyo: componentes, hooks, servicios, páginas y utilidades.
Lo que está en la raíz de `src/` es **global**: lo usa más de un módulo.

```
src/
├── modules/                    Una carpeta por funcionalidad
│   ├── auth/                   Login, sesión y roles
│   │   ├── components/         LoginForm, AdminOnly
│   │   ├── context/            AuthContext + AuthProvider (quién está logueado)
│   │   ├── hooks/              useAuth
│   │   ├── pages/              LoginPage
│   │   ├── services/           auth.service.js (Supabase Auth)
│   │   └── utils/              usuario.rules.js (roles, esAdmin…)
│   ├── dashboard/              Inicio: tarjetas, gráfico, más vendidos, reportes CSV
│   │   ├── components/         DashboardAdmin, DashboardEmpleado, FiltroReporte, TarjetasStock, TarjetasVentas, GraficoVentas, MasVendidos, ListaStockBajo
│   │   ├── hooks/              useDashboard (período desde la URL)
│   │   ├── pages/              DashboardPage
│   │   ├── services/           dashboard.service.js, reportes.service.js (descargas CSV)
│   │   └── utils/              rango.js (fechas del reporte), estadisticas.js (cuentas)
│   ├── productos/
│   │   ├── components/         ProductosTable, ProductoForm, ProductoFormDialog, ImportarProductosDialog, EstadoStockBadge…
│   │   ├── hooks/              useProductos, useProductoAcciones, useFiltroProductos
│   │   ├── pages/              ProductosPage
│   │   ├── services/           productos.service.js (axios: listar, crear, editar, eliminar), importar.service.js
│   │   └── utils/              producto.rules.js, importar.rules.js (leer y validar el CSV), producto.mapper.js
│   ├── movimientos/            Ventas, compras y ajustes (misma estructura)
│   ├── usuarios/               Listado y cambio de rol (misma estructura)
│   ├── auditoria/              Historial de cambios en productos (misma estructura)
│   ├── categorias/             ABM de categorías (misma estructura)
│   └── proveedores/            ABM de proveedores (misma estructura)
│
├── components/                 Componentes globales
│   ├── ui/                     shadcn/ui (button, card, dialog, table…)
│   ├── common/                 PageHeader, EmptyState, ConfirmDialog, FormField, StatCard, SearchInput, Paginacion…
│   └── layout/                 AppSidebar (menú lateral, se achica a íconos), MobileHeader (menú en celular), SidebarNav, UserMenu, ThemeToggle
├── hooks/                      Hooks globales (useAsync, useParametrosUrl, useDebounce, useTheme, useEnvioFormulario, useSidebarColapsado)
├── lib/                        axios.js (cliente con el token), supabase.js, env.js, errors.js, format.js, csv.js, paginacion.js
├── providers/  context/        AppProviders, ThemeProvider
├── router/                     Rutas y guards (RequireAuth, RequireAdmin)
├── layouts/                    AppLayout
├── pages/                      Páginas que no son de un módulo (404, falta configuración)
├── App.jsx
└── main.jsx
```

Dentro de un módulo los imports son relativos (`../services/…`); para usar algo global o de otro módulo se usa el alias `@/` (`@/components/ui/button.jsx`, `@/modules/auth/hooks/useAuth.js`).

Recorrido de "dar de alta un producto":
`ProductoFormDialog` → `useProductoAcciones().crear` → `productosService.crear` (valida con `producto.rules.js`, chequea que seas admin y hace `POST /rest/v1/productos` con axios) → si hay stock inicial, `movimientosService.registrar` con un ajuste "inicial".
