import React, { createContext, useContext, useState, useCallback } from 'react'
import Toast from '../Components/Toast'

const ToastContext = createContext()

export function ToastProvider({ children }) {
  const [message, setMessage] = useState(null)
  const [type, setType] = useState('success') // 'success', 'error', 'info'

  const showToast = useCallback((msg, msgType = 'success', duration = 3000) => {
    setMessage(msg)
    setType(msgType)
    // Toast component handles its own timeout, but we can also clear here if needed
  }, [])

  const clearToast = useCallback(() => {
    setMessage(null)
  }, [])

  return (
    <ToastContext.Provider value={{ showToast, clearToast }}>
      {children}
      <Toast message={message} type={type} onClose={clearToast} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}
