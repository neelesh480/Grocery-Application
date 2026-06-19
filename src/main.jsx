import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { CartProvider } from './context/CartContext'
import { ToastProvider } from './context/ToastContext' // Import ToastProvider

const container = document.getElementById('root')
const root = createRoot(container)
root.render(
  <ToastProvider> {/* Wrap with ToastProvider */}
    <CartProvider>
      <App />
    </CartProvider>
  </ToastProvider>
)
