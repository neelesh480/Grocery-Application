const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

export async function createOrder(order, token){
  if (!token) {
    throw new Error('Authentication token is missing. Please log in.')
  }

  const url = `${BASE}/orders`
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(order)
  })
  if (!res.ok) {
    const errorBody = await res.text()
    throw new Error(`Create order failed: ${res.status} ${res.statusText} - ${errorBody}`)
  }
  return res.json()
}

export async function getOrders(token){
  const url = `${BASE}/orders`
  const res = await fetch(url, { headers: { 'Accept': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) } })
  if (!res.ok) throw new Error(`Get orders failed: ${res.status} ${res.statusText}`)
  return res.json()
}

export async function getOrderById(id, token){
  const url = `${BASE}/orders/${id}`
  const res = await fetch(url, { headers: { 'Accept': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) } })
  if (!res.ok) throw new Error(`Get order ${id} failed: ${res.status} ${res.statusText}`)
  return res.json()
}

export default { createOrder, getOrders, getOrderById }
