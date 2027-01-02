import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { tryReloadForChunkError } from './lib/chunkRecovery'

// Automatically refresh once when a stale open tab hits a 404 chunk after a deploy.
window.addEventListener('vite:preloadError', (event) => {
  if (tryReloadForChunkError()) {
    event.preventDefault()
  }
})

// Promote non-blocking external font stylesheets without inline onload handlers (CSP-safe).
for (const link of document.querySelectorAll('link[data-async-style]')) {
  link.media = 'all'
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
