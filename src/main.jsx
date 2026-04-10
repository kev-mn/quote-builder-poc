import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// No StrictMode — avoids double-mounting GrapeJS in dev
createRoot(document.getElementById('root')).render(<App />)
