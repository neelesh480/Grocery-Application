import React, { useEffect, useState } from 'react'

export default function Toast({ message, onClose, duration = 3000 }){
  const [visible, setVisible] = useState(false)

  useEffect(()=>{
    if(!message) { setVisible(false); return }
    setVisible(true)
    const t = setTimeout(()=>{ setVisible(false); setTimeout(()=>onClose && onClose(), 300) }, duration)
    return ()=>clearTimeout(t)
  }, [message])

  if(!message) return null

  return (
    <div aria-live="polite" role="status" className="fixed bottom-6 right-6 z-50">
      <div style={{
        transition: 'transform 300ms ease, opacity 300ms ease',
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(10px) scale(.98)',
        opacity: visible ? 1 : 0,
        background: '#16a34a',
        color: 'white',
        padding: '10px 14px',
        borderRadius: 8,
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
      }}>
        {message}
      </div>
    </div>
  )
}
