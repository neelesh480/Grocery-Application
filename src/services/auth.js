const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

export async function login(email, password){
  const url = `${BASE}/auth/login`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  if (!res.ok) throw new Error(`Login failed: ${res.status} ${res.statusText}`)
  return res.json()
}

export async function signup(payload){
  const url = `${BASE}/auth/signup`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error(`Signup failed: ${res.status} ${res.statusText}`)
  return res.json()
}

export default { login, signup }
