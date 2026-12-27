// Browser entry point: loads global styles, then mounts <App /> into index.html.
// global.css must be imported before App so page and component CSS can override it.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import './styles/themes.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
