import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import orders from '../services/orders'
import { formatCurrency, formatDate } from '../utils/format'
import jsPDF from 'jspdf'
import 'jspdf-autotable'

export default function OrderConfirmation(){
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState(null)

  async function load(){
    try{
      const token = localStorage.getItem('authToken')
      const data = await orders.getOrderById(id, token)
      setOrder(data)
    }catch(err){ setError(err.message) }
  }

  useEffect(()=>{ load() }, [id])

  async function simulatePayment(){
    setLoading(true); setMsg(null)
    try{
      const token = localStorage.getItem('authToken')
      // simulate a transaction id
      const tx = 'TX-' + Math.random().toString(36).slice(2,10).toUpperCase()
      const res = await fetch((import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api') + `/orders/${id}/payment?transactionId=${tx}`, {
        method: 'POST', headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) }
      })
      if(!res.ok) throw new Error(`Payment failed: ${res.status} ${res.statusText}`)
      const updated = await orders.getOrderById(id, token)
      setOrder(updated); setMsg('Payment successful: ' + tx)
    }catch(err){ setMsg('Payment error: ' + err.message) }
    finally{ setLoading(false) }
  }

  function downloadInvoice() {
    if (!order) return
    const doc = new jsPDF()

    // Header
    doc.setFontSize(20)
    doc.text('Grocery Store Invoice', 14, 22)

    doc.setFontSize(10)
    doc.text(`Order #: ${order.orderNumber || order.id}`, 14, 32)
    doc.text(`Date: ${formatDate(order.createdAt)}`, 14, 38)
    doc.text(`Status: ${order.status}`, 14, 44)

    // Table
    const tableColumn = ["Item", "Quantity", "Price", "Subtotal"]
    const tableRows = []

    order.items.forEach(item => {
      const itemData = [
        item.productName || item.productId,
        item.quantity,
        formatCurrency(item.price),
        formatCurrency(item.subtotal || item.price * item.quantity)
      ]
      tableRows.push(itemData)
    })

    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: 50,
    })

    const finalY = doc.lastAutoTable.finalY || 50
    doc.text(`Total Amount: ${formatCurrency(order.totalAmount)}`, 14, finalY + 10)

    doc.save(`invoice_${order.orderNumber || order.id}.pdf`)
  }

  if(error) return <div className="max-w-6xl mx-auto p-6">Error loading order: {error}</div>
  if(!order) return <div className="max-w-6xl mx-auto p-6">Loading order...</div>

  const steps = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED']
  const currentStepIndex = steps.indexOf(order.status) >= 0 ? steps.indexOf(order.status) : 0

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <svg key={`full-${i}`} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.683-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.565-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        {halfStar && (
          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.683-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.565-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            <path fill="url(#half-star-gradient)" d="M10 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.683-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.565-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            <defs>
              <linearGradient id="half-star-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="50%" stopColor="#fbbf24" />
                <stop offset="50%" stopColor="#d1d5db" />
              </linearGradient>
            </defs>
          </svg>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <svg key={`empty-${i}`} className="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.683-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.565-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Order Details</h2>
        <button
          onClick={downloadInvoice}
          className="px-4 py-2 bg-gray-800 text-white text-sm rounded hover:bg-gray-700 flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download Invoice
        </button>
      </div>

      {/* Status Timeline */}
      <div className="bg-white rounded p-8 shadow mb-6">
        <div className="relative flex justify-between items-center w-full max-w-3xl mx-auto">
          {/* Progress Bar Background */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-0 transform -translate-y-1/2"></div>

          {/* Active Progress Bar */}
          <div
            className="absolute top-1/2 left-0 h-1 bg-green-500 -z-0 transform -translate-y-1/2 transition-all duration-500"
            style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
          ></div>

          {steps.map((step, index) => {
            const isCompleted = index <= currentStepIndex
            const isCurrent = index === currentStepIndex

            return (
              <div key={step} className="relative z-10 flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${
                  isCompleted ? 'bg-green-500 border-green-500 text-white' : 'bg-white border-gray-300 text-gray-400'
                }`}>
                  {isCompleted ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-xs">{index + 1}</span>
                  )}
                </div>
                <div className={`mt-2 text-xs font-medium ${isCurrent ? 'text-green-600' : 'text-gray-500'}`}>
                  {step}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded p-6 shadow">
          <h3 className="font-semibold text-lg mb-4 border-b pb-2">Items</h3>
          <ul className="divide-y">
            {order.items && order.items.map((it, idx)=>(
              <li key={idx} className="py-3 flex justify-between items-center">
                <div>
                  <div className="font-medium">{it.productName || it.productId}</div>
                  <div className="text-sm text-gray-500">Qty: {it.quantity}</div>
                </div>
                <div className="font-medium">
                  {formatCurrency(it.subtotal || it.price || 0)}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t flex justify-between items-center">
            <span className="font-bold text-lg">Total</span>
            <span className="font-bold text-xl text-blue-600">{formatCurrency(order.totalAmount)}</span>
          </div>
        </div>

        <div className="bg-white rounded p-6 shadow h-fit">
          <h3 className="font-semibold text-lg mb-4 border-b pb-2">Order Info</h3>
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-gray-500 block">Order Number</span>
              <span className="font-medium">{order.orderNumber}</span>
            </div>
            <div>
              <span className="text-gray-500 block">Date</span>
              <span className="font-medium">{formatDate(order.createdAt)}</span>
            </div>
            <div>
              <span className="text-gray-500 block">Payment Status</span>
              <span className={`font-medium ${
                order.paymentStatus === 'COMPLETED' ? 'text-green-600' : 'text-orange-600'
              }`}>
                {order.paymentStatus || 'N/A'}
              </span>
            </div>

            {order.paymentStatus !== 'COMPLETED' && (
              <div className="mt-6 pt-4 border-t">
                <button
                  onClick={simulatePayment}
                  disabled={loading}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 disabled:opacity-50 transition-colors"
                >
                  {loading ? 'Processing...' : 'Pay Now'}
                </button>
                {msg && <div className="mt-2 text-xs text-center text-gray-600">{msg}</div>}
              </div>
            )}
          </div>
        </div>
      </div>

      {order.deliveryGuy && (
        <div className="bg-white rounded p-6 shadow mt-6">
          <h3 className="font-semibold text-lg mb-4 border-b pb-2">Delivery Information</h3>
          <div className="flex items-center gap-4 mb-4">
            <img src={order.deliveryGuy.profileImageUrl || "https://via.placeholder.com/150"} alt={order.deliveryGuy.name} className="w-16 h-16 rounded-full object-cover shadow" />
            <div>
              <p className="font-medium text-lg">{order.deliveryGuy.name}</p>
              <div className="flex items-center gap-1 text-sm text-gray-600">
                {renderStars(order.deliveryGuy.rating)}
                <span>({order.deliveryGuy.rating})</span>
              </div>
              <a href={`tel:${order.deliveryGuy.phoneNumber}`} className="text-blue-600 hover:underline text-sm flex items-center gap-1 mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {order.deliveryGuy.phoneNumber}
              </a>
            </div>
          </div>

          <h4 className="font-semibold text-md mb-2">Live Tracking</h4>
          <div className="relative w-full h-64 bg-gray-200 rounded-lg overflow-hidden shadow-inner">
            {/* Simulated Google Map */}
            <iframe
              title="Delivery Tracking Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src={`https://www.google.com/maps/embed/v1/directions?key=YOUR_GOOGLE_MAPS_API_KEY&origin=Grocery+Store+Location&destination=${encodeURIComponent(order.deliveryAddress)}&mode=driving`}
            ></iframe>
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 text-white text-center p-4">
              <p>Simulated tracking: Map shows route from store to your address.</p>
              <p className="text-xs mt-1">Replace 'YOUR_GOOGLE_MAPS_API_KEY' with your actual key for live functionality.</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6">
        <Link to="/orders" className="text-blue-600 hover:underline flex items-center gap-1">
          &larr; Back to Orders
        </Link>
      </div>
    </section>
  )
}
