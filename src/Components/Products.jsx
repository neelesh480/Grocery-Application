import React, { useEffect, useState, useMemo } from 'react'
import { useLocation, Link } from 'react-router-dom'
import SAMPLE_PRODUCTS from '../data/products'
import api from '../services/api'
import { useCart } from '../context/CartContext'
import { formatCurrency } from '../utils/format'

// Category Styles
const categoryStyles = {
  'Fruits': { icon: '🍎', bg: 'bg-red-50', hoverBg: 'hover:bg-red-100', text: 'text-red-800' },
  'Vegetables': { icon: '🥦', bg: 'bg-green-50', hoverBg: 'hover:bg-green-100', text: 'text-green-800' },
  'Dairy': { icon: '🥛', bg: 'bg-blue-50', hoverBg: 'hover:bg-blue-100', text: 'text-blue-800' },
  'Meat': { icon: '🥩', bg: 'bg-pink-50', hoverBg: 'hover:bg-pink-100', text: 'text-pink-800' },
  'Grains': { icon: '🍞', bg: 'bg-yellow-50', hoverBg: 'hover:bg-yellow-100', text: 'text-yellow-800' },
  'Default': { icon: '🛒', bg: 'bg-gray-50', hoverBg: 'hover:bg-gray-100', text: 'text-gray-800' },
}

const ProductCard = ({ product }) => {
  const { items, add, updateQuantity, remove } = useCart()
  const cartItem = items.find(i => i.id === product.id)
  const quantity = cartItem ? cartItem.quantity : 0

  const handleAdd = () => add({ id: product.id, name: product.name, price: product.price, currency: product.currency || 'INR' })
  const handleIncrease = () => updateQuantity(items.findIndex(i => i.id === product.id), quantity + 1)
  const handleDecrease = () => {
    if (quantity === 1) {
      remove(items.findIndex(i => i.id === product.id))
    } else {
      updateQuantity(items.findIndex(i => i.id === product.id), quantity - 1)
    }
  }

  const price = Number(product.price || 0)
  const discount = product.discountPercentage || 0
  const originalPrice = discount > 0 ? price / (1 - discount / 100) : price
  const isLowStock = (product.stockQuantity || 0) < 10 && (product.stockQuantity || 0) > 0
  const style = categoryStyles[product.categoryName] || categoryStyles.Default

  return (
    <div className={`relative rounded-lg shadow-md p-4 transition-all duration-300 group overflow-hidden ${style.bg} ${style.hoverBg}`}>
      {/* Badges */}
      <div className="absolute top-3 right-3 z-10 flex flex-col items-center gap-2">
        {discount > 0 && (
          <div className="bg-red-500 text-white w-10 h-10 rounded-full flex flex-col items-center justify-center text-xs font-bold shadow-lg">
            <span>{discount}%</span>
            <span>OFF</span>
          </div>
        )}
        {isLowStock && (
          <div className="bg-yellow-500 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg" title={`Only ${product.stockQuantity} left!`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-shrink-0">
          <img src={product.imageUrl || product.image} alt={product.name} className="w-24 h-24 object-cover rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110" />
          <div className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center text-xl shadow-md ${style.bg}`}>
            {style.icon}
          </div>
        </div>

        <div className="flex-1">
          <h3 className={`font-bold text-lg ${style.text} group-hover:text-black transition-colors`}>{product.name}</h3>

          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-xl font-bold text-gray-900">{formatCurrency(price, 'en-IN', 'INR')}</span>
            {discount > 0 && <span className="text-sm text-gray-400 line-through">{formatCurrency(originalPrice, 'en-IN', 'INR')}</span>}
          </div>

          <div className="mt-4">
            {quantity === 0 ? (
              <button onClick={handleAdd} className="w-full px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all active:scale-95">
                Add to Cart
              </button>
            ) : (
              <div className="flex items-center justify-between bg-white rounded-lg shadow-inner">
                <button onClick={handleDecrease} className="px-4 py-2 text-red-500 font-bold text-xl hover:bg-red-50 rounded-l-lg">-</button>
                <span className="font-bold text-lg">{quantity}</span>
                <button onClick={handleIncrease} className="px-4 py-2 text-green-500 font-bold text-xl hover:bg-green-50 rounded-r-lg">+</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Products(){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [source, setSource] = useState('') // 'api' or 'sample'
  const location = useLocation()
  const category = useMemo(() => new URLSearchParams(location.search).get('category'), [location.search])

  const replacements = [
    { id: 'r-egg', name: 'Eggs (12 pcs)', price: 60, imageUrl: 'https://via.placeholder.com/400x300?text=Eggs', currency: 'INR', discountPercentage: 5, stockQuantity: 100, categoryName: 'Dairy' },
    { id: 'r-cashews', name: 'Cashews (250g)', price: 499, imageUrl: 'https://via.placeholder.com/400x300?text=Cashews', currency: 'INR', discountPercentage: 15, stockQuantity: 20, categoryName: 'Grains' },
    { id: 'r-dryfruits', name: 'Mixed Dry Fruits (250g)', price: 399, imageUrl: 'https://via.placeholder.com/400x300?text=Dry+Fruits', currency: 'INR', discountPercentage: 10, stockQuantity: 5, categoryName: 'Fruits' }
  ]

  function replaceMeats(list){
    if(!Array.isArray(list)) return list || []
    const filtered = list.filter(p => {
      const name = (p.name || '').toString().toLowerCase()
      const cat = (p.categoryName || p.category || '').toString().toLowerCase()
      if(name.includes('meat')) return false
      if(cat.includes('meat')) return false
      return true
    })
    return [...filtered, ...replacements]
  }

  useEffect(()=>{
    let mounted = true
    async function load(){
      try{
        const data = await api.getProducts()
        const transformed = replaceMeats(data)
        if(mounted){ setProducts(transformed); setLoading(false); setSource('api') }
      }catch(err){
        const transformed = replaceMeats(SAMPLE_PRODUCTS)
        if(mounted){ setProducts(transformed); setError(err.message); setLoading(false); setSource('sample') }
      }
    }
    load()
    return ()=>{ mounted = false }
  },[])

  const filteredProducts = useMemo(() => {
    if (!category) return products
    return products.filter(p => p.categoryName === category)
  }, [products, category])

  if(loading) return <div className="text-center py-10">Loading products...</div>

  return (
    <section className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-3xl font-bold text-gray-800">
            {category ? category : 'Our Products'}
          </h2>
          {category && (
            <Link to="/products" className="text-sm text-blue-600 hover:underline">
              &times; Clear Filter
            </Link>
          )}
        </div>
        {source === 'api' && <span className="text-sm text-green-700">Loaded from API</span>}
        {source === 'sample' && <span className="text-sm text-yellow-700">Using sample fallback (API unreachable)</span>}
      </div>
      {error && <div className="mb-4 text-yellow-700">Failed to load from API: {error} — showing sample data</div>}

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="text-center py-10 bg-white rounded-lg shadow">
          <h3 className="text-xl font-semibold">No products found in this category.</h3>
          <p className="text-gray-600 mt-2">Try clearing the filter to see all available products.</p>
        </div>
      )}
    </section>
  )
}
