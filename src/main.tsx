import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const DESIGN_WIDTH = 1920
const DESIGN_HEIGHT = 920

function applyScale() {
  const scale = window.innerWidth / DESIGN_WIDTH

  const root = document.getElementById('root')!
  root.style.width = `${DESIGN_WIDTH}px`
  root.style.height = `${DESIGN_HEIGHT}px`
  root.style.transform = `scale(${scale})`
  root.style.transformOrigin = '0 0'

  document.body.style.overflow = 'hidden'
  document.body.style.width = '100vw'
  document.body.style.height = '100vh'
}

applyScale()
window.addEventListener('resize', applyScale)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
