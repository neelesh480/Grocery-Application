import React, { useEffect, useState } from 'react'
import orders from '../services/orders'
import { Link, useNavigate } from 'react-router-dom'
import { formatCurrency, formatDate } from '../utils/format'
import { useCart } from '../context/CartContext'

export default function OrderHistory(){
  const [ordersList, setOrdersList] = useState(null)
  const [error, setError] = useState(null)
  const { add } = useCart()
  const navigate = useNavigate()

  useEffect(()=>{
    let mounted = true
    async function load(){
      try{
        const token = localStorage.getItem('authToken')
        const data = await orders.getOrders(token)
        if(mounted) setOrdersList(data)
      }catch(err){ if(mounted) setError(err.message) }
    }
    load()
    return ()=>{ mounted=false }
  },[])

  function handleReorder(order){
    if(!order.items) return
    order.items.forEach(item => {
      add({
        id: item.productId,
        name: item.productName,
        price: item.price,
        quantity: item.quantity
      })
    })
    navigate('/cart')
  }

  if(error) return <div className="max-w-6xl mx-auto p-6">Error loading orders: {error}</div>
  if(ordersList === null) return <div className="max-w-6xl mx-auto p-6">Loading orders...</div>

  return (
    <section className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Your Orders</h2>
      <div className="bg-white rounded p-6 shadow">
        {ordersList.length === 0 && <div>No orders yet.</div>}
        <ul>
          {ordersList.map(o=> (
            <li key={o.id} className="py-4 border-b last:border-0">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="font-semibold text-lg">Order #{o.orderNumber || o.id}</div>
                  <div className="text-sm text-gray-600">{formatDate(o.createdAt)}</div>
                  <div className="text-sm mt-1">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      o.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                      o.status === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {o.status}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 w-full sm:w-auto">
                  <div className="text-xl font-bold text-gray-800">{formatCurrency(o.totalAmount)}</div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleReorder(o)}
                      className="px-3 py-1.5 text-sm border border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition-colors"
                    >
                      Re-order
                    </button>
                    <Link
                      to={`/orders/${o.id}`}
                      className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
