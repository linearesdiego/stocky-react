import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/index.css'
import { envConfigurado } from '@/lib/env.js'
import { App } from '@/App.jsx'
import { ConfigFaltantePage } from '@/pages/ConfigFaltantePage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>{envConfigurado ? <App /> : <ConfigFaltantePage />}</StrictMode>,
)
