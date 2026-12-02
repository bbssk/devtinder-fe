import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  // Comment strict mode for one API call /profile/view
  //<StrictMode>
    <App />
  //</StrictMode>,
)
