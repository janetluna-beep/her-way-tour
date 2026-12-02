import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/kaushan-script/400.css'
import '@fontsource/itim/400.css'
import '@fontsource/mali/400.css'
import '@fontsource/mali/600.css'
import '@fontsource/mali/700.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
