const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

export async function getSlots(){
  const url = `${BASE}/delivery-slots`
  const res = await fetch(url, { headers: { 'Accept': 'application/json' } })
  if (!res.ok) throw new Error(`Get slots failed: ${res.status} ${res.statusText}`)
  return res.json()
}

export default { getSlots }
