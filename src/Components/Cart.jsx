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

  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showGuestForm, setShowGuestForm] = useState(false)
  const [guestDetails, setGuestDetails] = useState({
    guestName: '',
    guestEmail: '',
    deliveryAddress: '',
    phoneNumber: ''
  })

  useEffect(() => {
    const token = localStorage.getItem('authToken')
    setIsLoggedIn(!!token)
  }, [])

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

  const handleGuestDetailsChange = (e) => {
    const { name, value } = e.target
    setGuestDetails(prev => ({ ...prev, [name]: value }))
  }

  async function doCheckout(){
    setLoading(true); setMessage(null)
    const token = localStorage.getItem('authToken')
    let orderPayload = {
      items: items.map(i => ({ productId: i.id, quantity: i.quantity })),
      deliverySlotId: selectedSlot ? selectedSlot.id : null,
      paymentMethod: 'CASH_ON_DELIVERY' // Default for now, can be expanded
    }

    if (!isLoggedIn) {
      // Guest checkout
      if (!guestDetails.guestName || !guestDetails.guestEmail || !guestDetails.deliveryAddress || !guestDetails.phoneNumber) {
        setMessage('Please fill in all guest details for checkout.')
        setLoading(false)
        return
      }
      orderPayload = { ...orderPayload, ...guestDetails }
    } else {
      // Logged-in user checkout
      // For logged-in users, deliveryAddress and phoneNumber are typically fetched from profile
      // For simplicity, we'll use dummy values or expect them to be set in backend based on user ID
      // In a real app, you'd fetch user's default address/phone or have a selection step
      orderPayload.deliveryAddress = guestDetails.deliveryAddress || "User's default address" // Placeholder
      orderPayload.phoneNumber = guestDetails.phoneNumber || "User's default phone" // Placeholder
    }

    try{
      const result = await orders.createOrder(orderPayload, token) // Pass token (can be null for guest)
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

        <div className="mt-4 border-t pt-4">
          <div className="flex justify-between text-lg">
            <span>Subtotal:</span>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>
          <div className="flex justify-between text-lg">
            <span>Tax ({(cfg.tax*100).toFixed(2)}%):</span>
            <strong>{formatCurrency(taxAmount)}</strong>
          </div>
          <div className="flex justify-between text-xl font-bold mt-2">
            <span>Total:</span>
            <strong>{formatCurrency(total)}</strong>
          </div>
        </div>

        <div className="mt-6">
          <label className="block mb-2 text-lg font-semibold">Delivery Slot</label>
          <select className="w-full border rounded px-3 py-2 text-gray-700 bg-white focus:ring-blue-500 focus:border-blue-500" value={selectedSlot ? selectedSlot.id : ''} onChange={e=>{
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

        {!isLoggedIn && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="font-semibold text-blue-800 mb-3">You are not logged in.</p>
            <div className="flex gap-3">
              <button
                onClick={() => navigate('/login')}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Login / Signup
              </button>
              <button
                onClick={() => setShowGuestForm(!showGuestForm)}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                {showGuestForm ? 'Hide Guest Details' : 'Continue as Guest'}
              </button>
            </div>
            {showGuestForm && (
              <div className="mt-4 space-y-3">
                <h3 className="font-semibold text-gray-800">Guest Details</h3>
                <input type="text" name="guestName" value={guestDetails.guestName} onChange={handleGuestDetailsChange} placeholder="Your Name" className="w-full border rounded px-3 py-2" required />
                <input type="email" name="guestEmail" value={guestDetails.guestEmail} onChange={handleGuestDetailsChange} placeholder="Your Email" className="w-full border rounded px-3 py-2" required />
                <input type="text" name="phoneNumber" value={guestDetails.phoneNumber} onChange={handleGuestDetailsChange} placeholder="Phone Number" className="w-full border rounded px-3 py-2" required />
                <textarea name="deliveryAddress" value={guestDetails.deliveryAddress} onChange={handleGuestDetailsChange} placeholder="Delivery Address" className="w-full border rounded px-3 py-2" rows="3" required></textarea>
              </div>
            )}
          </div>
        )}

        <div className="mt-6">
          <button onClick={doCheckout} disabled={loading} className="w-full px-4 py-3 bg-green-600 text-white text-xl font-semibold rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50">
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>
          {message && <div className="mt-4 text-red-600 text-center">{message}</div>}
        </div>
      </div>
      <Toast message={toast} onClose={()=>setToast(null)} />
    </section>
  )
}
