import React, { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext'
import orders from '../services/orders'
import deliverySlotsService from '../services/deliverySlots'
import { useNavigate } from 'react-router-dom'
import Toast from './Toast'
import { formatCurrency, getConfig } from '../utils/format'

export default function Cart(){
  const { items, updateQuantity, remove, clear } = useCart()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const [toast, setToast] = useState(null)
  const [slots, setSlots] = useState([])
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [retryToken, setRetryToken] = useState(0)
  const navigate = useNavigate()
  const cfg = getConfig()

  useEffect(()=>{
    let mounted = true
    async function loadSlots(){
      try{
        const data = await deliverySlotsService.getSlots()
        if(mounted) setSlots(data || [])
      }catch(e){ /* ignore, slots optional */ }
    }
    loadSlots()
    return ()=>{ mounted=false }
  },[])

  function itemSubtotal(it){
    const price = Number(it.price || 0)
    const qty = Number(it.quantity || 1)
    const subtotal = price * qty
    return subtotal
  }

  const subtotal = items.reduce((s,i)=> s + itemSubtotal(i), 0)
  const taxRate = cfg.tax || 0
  const taxAmount = subtotal * taxRate
  const total = subtotal + taxAmount

  async function doCheckout(){
    const token = localStorage.getItem('authToken')
    if (!token) {
      setMessage('You must be logged in to place an order.')
      navigate('/login')
      return
    }

    setLoading(true); setMessage(null)
    try{
      const order = {
        items: items.map(i => ({ productId: i.id, quantity: i.quantity })),
        deliverySlotId: selectedSlot ? selectedSlot.id : null
      }
      const result = await orders.createOrder(order, token)
      clear()
      setToast('Order placed successfully')
      navigate(`/orders/${result.id}`)
    }catch(err){
      setMessage('Order failed: ' + err.message)
    }finally{ setLoading(false) }
  }

  function retry(){ setRetryToken(prev=>prev+1); doCheckout() }

  if(items.length === 0) return (
    <section className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Cart</h2>
      <div className="bg-white rounded p-6 shadow">Your cart is empty.</div>
      <Toast message={toast} onClose={()=>setToast(null)} />
    </section>
  )

  return (
    <section className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Cart</h2>
      <div className="bg-white rounded p-6 shadow">
        <ul>
          {items.map((it, idx) => (
            <li key={idx} className="flex justify-between py-2 items-center">
              <div>
                <div className="font-semibold">{it.name}</div>
                <div className="text-sm text-gray-600">{formatCurrency(it.price, null, it.currency)}</div>
              </div>
              <div className="flex items-center">
                <input type="number" min="1" value={it.quantity} onChange={e=> updateQuantity(idx, Number(e.target.value)) } className="w-20 border rounded px-2 py-1 mr-4" />
                <div className="mr-4">{formatCurrency(itemSubtotal(it), null, it.currency)}</div>
                <button onClick={()=>remove(idx)} className="text-red-600">Remove</button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4">Subtotal: <strong>{formatCurrency(subtotal)}</strong></div>
        <div>Tax ({(cfg.tax*100).toFixed(2)}%): <strong>{formatCurrency(taxAmount)}</strong></div>
        <div className="mb-4">Total: <strong>{formatCurrency(total)}</strong></div>

        <div className="mt-4">
          <label className="block mb-2">Delivery slot</label>
          <select className="border rounded px-3 py-2" value={selectedSlot ? selectedSlot.id : ''} onChange={e=>{
            const id = e.target.value
            const s = slots.find(x=>String(x.id)===String(id))
            setSelectedSlot(s)
          }}>
            <option value="">-- Select a slot (optional) --</option>
            {slots.map(s=> (
              <option key={s.id} value={s.id}>{s.deliveryDate} {s.startTime}-{s.endTime}</option>
            ))}
          </select>
        </div>

        <div className="mt-4">
          <button onClick={doCheckout} disabled={loading} className="px-4 py-2 bg-green-600 text-white rounded">{loading ? 'Placing...' : 'Place Order'}</button>
          {message && <button onClick={retry} className="ml-4 px-3 py-2 bg-yellow-500 rounded">Retry</button>}
        </div>
        {message && <div className="mt-4 text-red-600">{message}</div>}
      </div>
      <Toast message={toast} onClose={()=>setToast(null)} />
    </section>
  )
}
