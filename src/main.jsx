import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'pixel-react/lib/styles.css';
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
