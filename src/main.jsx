import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { CreativeProvider } from './context/CreativeContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CreativeProvider>
      <App />
    </CreativeProvider>
  </StrictMode>,
)
