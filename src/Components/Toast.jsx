import React, { useEffect, useState } from 'react'

export default function Toast({ message, type = 'success', onClose, duration = 3000 }){
  const [visible, setVisible] = useState(false)

  useEffect(()=>{
    if(!message) { setVisible(false); return }
    setVisible(true)
    const t = setTimeout(()=>{ setVisible(false); setTimeout(()=>onClose && onClose(), 300) }, duration)
    return ()=>clearTimeout(t)
  }, [message, duration]) // Added duration to dependency array

  if(!message) return null

  const bgColor = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  }[type] || 'bg-green-500' // Default to green

  return (
    <div aria-live="polite" role="status" className="fixed bottom-6 right-6 z-50">
      <div className={`flex items-center gap-2 text-white p-3 rounded-lg shadow-xl ${bgColor}`} style={{
        transition: 'transform 300ms ease, opacity 300ms ease',
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(10px) scale(.98)',
        opacity: visible ? 1 : 0,
      }}>
        {type === 'success' && (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )}
        {type === 'error' && (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )}
        {type === 'info' && (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )}
        <span>{message}</span>
      </div>
    </div>
  )
}
