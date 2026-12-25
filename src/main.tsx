import '@fontsource-variable/figtree/index.css'
import './estilos/base.css'
import './estilos/componentes.css'
import './estilos/trilha.css'
import './estilos/atividade.css'
import './estilos/paginas.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { emoldurar } from './moldura'
import { iniciarSincronizacao } from './estado/sincronizacao'
import { registrarServiceWorker } from './pwa'

registrarServiceWorker()
if (!emoldurar()) {
  iniciarSincronizacao()
  createRoot(document.getElementById('raiz')!).render(<StrictMode><App /></StrictMode>)
}
