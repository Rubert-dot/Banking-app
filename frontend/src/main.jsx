import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { Toaster } from 'react-hot-toast'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: '#1A2236',
          color: '#fff',
          border: '1px solid #1E2D45',
          borderRadius: '12px',
        },
      }}
    />
    <App />
  </React.StrictMode>
)