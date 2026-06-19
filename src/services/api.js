// Simple API service that reads VITE_API_BASE_URL from environment
const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

export async function getProducts(filters = {}){
  const params = new URLSearchParams()
  if (filters.category) params.append('categoryId', filters.category)
  if (filters.search) params.append('search', filters.search)
  if (filters.minPrice) params.append('minPrice', filters.minPrice)
  if (filters.maxPrice) params.append('maxPrice', filters.maxPrice)
  if (filters.onSale) params.append('onSale', filters.onSale)
  if (filters.inStock) params.append('inStock', filters.inStock)
  if (filters.minRating) params.append('minRating', filters.minRating)
  if (filters.sortBy) params.append('sortBy', filters.sortBy)
  if (filters.sortDir) params.append('sortDir', filters.sortDir)

  const url = `${BASE}/products?${params.toString()}`
  const res = await fetch(url, { headers: { 'Accept': 'application/json' } })
  if (!res.ok) throw new Error(`API request failed: ${res.status} ${res.statusText}`)
  return res.json()
}

export async function getProductById(id){
  const url = `${BASE}/products/${id}`
  const res = await fetch(url, { headers: { 'Accept': 'application/json' } })
  if (!res.ok) throw new Error(`API request failed: ${res.status} ${res.statusText}`)
  return res.json()
}

export async function submitReview(productId, rating, comment, token){
  if (!token) {
    throw new Error('Authentication token is missing. Please log in.')
  }
  const url = `${BASE}/reviews`
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ productId, rating, comment })
  })
  if (!res.ok) {
    const errorBody = await res.text()
    throw new Error(`Submit review failed: ${res.status} ${res.statusText} - ${errorBody}`)
  }
  return res.json()
}

export async function getUserProfile(token){
  if (!token) {
    throw new Error('Authentication token is missing. Please log in.')
  }
  const url = `${BASE}/user/profile`
  const res = await fetch(url, {
    headers: {
      'Accept': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  })
  if (!res.ok) {
    const errorBody = await res.text()
    throw new Error(`Get user profile failed: ${res.status} ${res.statusText} - ${errorBody}`)
  }
  return res.json()
}

export async function updateUserProfile(profileData, token){
  if (!token) {
    throw new Error('Authentication token is missing. Please log in.')
  }
  const url = `${BASE}/user/profile`
  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(profileData)
  })
  if (!res.ok) {
    const errorBody = await res.text()
    throw new Error(`Update user profile failed: ${res.status} ${res.statusText} - ${errorBody}`)
  }
  return res.json()
}

export default { getProducts, getProductById, submitReview, getUserProfile, updateUserProfile }
