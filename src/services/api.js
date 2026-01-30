// Simple API service that reads VITE_API_BASE_URL from environment
const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

export async function getProducts(){
  const url = `${BASE}/products`
  const res = await fetch(url, { headers: { 'Accept': 'application/json' } })
  if (!res.ok) throw new Error(`API request failed: ${res.status} ${res.statusText}`)
  return res.json()
}

export default { getProducts }
