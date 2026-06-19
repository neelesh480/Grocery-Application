import React, { useEffect, useState, useMemo } from 'react'
import { useLocation, Link, useSearchParams } from 'react-router-dom'
import SAMPLE_PRODUCTS from '../data/products'
import api from '../services/api'
import { useCart } from '../context/CartContext'
import { formatCurrency } from '../utils/format'

// Category Styles (moved outside component for reusability)
const categoryStyles = {
  'Fruits': { icon: '🍎', bg: 'bg-red-50', hoverBg: 'hover:bg-red-100', text: 'text-red-800' },
  'Vegetables': { icon: '🥦', bg: 'bg-green-50', hoverBg: 'hover:bg-green-100', text: 'text-green-800' },
  'Dairy': { icon: '🥛', bg: 'bg-blue-50', hoverBg: 'hover:bg-blue-100', text: 'text-blue-800' },
  'Meat': { icon: '🥩', bg: 'bg-pink-50', hoverBg: 'hover:bg-pink-100', text: 'text-pink-800' },
  'Grains': { icon: '🍞', bg: 'bg-yellow-50', hoverBg: 'hover:bg-yellow-100', text: 'text-yellow-800' },
  'Snacks': { icon: '🍿', bg: 'bg-purple-50', hoverBg: 'hover:bg-purple-100', text: 'text-purple-800' },
  'Default': { icon: '🛒', bg: 'bg-gray-50', hoverBg: 'hover:bg-gray-100', text: 'text-gray-800' },
}

// ProductCard Component (remains mostly the same, but now uses product.averageRating)
const ProductCard = ({ product }) => {
  const { items, add, updateQuantity, remove } = useCart()
  const cartItem = items.find(i => i.id === product.id)
  const quantity = cartItem ? cartItem.quantity : 0

  const handleAdd = (e) => {
    e.preventDefault(); // Prevent navigation when clicking add to cart
    e.stopPropagation(); // Stop event bubbling
    add({ id: product.id, name: product.name, price: product.price, currency: product.currency || 'INR' })
  }
  const handleIncrease = (e) => {
    e.preventDefault(); e.stopPropagation();
    updateQuantity(items.findIndex(i => i.id === product.id), quantity + 1)
  }
  const handleDecrease = (e) => {
    e.preventDefault(); e.stopPropagation();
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

      <Link to={`/products/${product.id}`} className="block"> {/* Link entire card to product details */}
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
            {product.averageRating > 0 && (
              <div className="flex items-center text-sm text-gray-600 mt-1">
                {/* Render stars based on averageRating */}
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < Math.floor(product.averageRating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.683-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.565-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="ml-1">({product.reviewCount})</span>
              </div>
            )}
          </div>
        </div>
      </Link>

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
  )
}

export default function Products(){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [source, setSource] = useState('') // 'api' or 'sample'
  const [searchParams, setSearchParams] = useSearchParams()

  // State for filters, initialized from URL search params
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '')
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '')
  const [onSale, setOnSale] = useState(searchParams.get('onSale') === 'true')
  const [inStock, setInStock] = useState(searchParams.get('inStock') === 'true')
  const [minRating, setMinRating] = useState(searchParams.get('minRating') || '')
  const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'name')
  const [sortDir, setSortDir] = useState(searchParams.get('sortDir') || 'asc')
  const category = searchParams.get('category') // Category from Home page link

  // Fetch products based on filters
  useEffect(() => {
    let mounted = true
    async function loadProducts() {
      setLoading(true)
      setError(null)
      try {
        const filters = {
          category: category, // Use category from URL
          search,
          minPrice: minPrice ? parseFloat(minPrice) : undefined,
          maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
          onSale,
          inStock,
          minRating: minRating ? parseFloat(minRating) : undefined,
          sortBy,
          sortDir,
        }
        const data = await api.getProducts(filters)
        const transformed = replaceMeats(data) // Still apply meat replacement
        if (mounted) {
          setProducts(transformed)
          setLoading(false)
          setSource('api')
        }
      } catch (err) {
        // Fallback to sample data if API fails
        const transformed = replaceMeats(SAMPLE_PRODUCTS)
        if (mounted) {
          setProducts(transformed)
          setError(err.message)
          setLoading(false)
          setSource('sample')
        }
      }
    }
    loadProducts()
    return () => { mounted = false }
  }, [search, minPrice, maxPrice, onSale, inStock, minRating, sortBy, sortDir, category]) // Re-fetch on filter/sort change

  // Function to update URL search params
  const updateUrlParams = (newFilters) => {
    const currentParams = Object.fromEntries([...searchParams])
    const updatedParams = { ...currentParams, ...newFilters }

    // Clean up empty/default values
    for (const key in updatedParams) {
      if (!updatedParams[key] || updatedParams[key] === '' || (key === 'onSale' && updatedParams[key] === 'false') || (key === 'inStock' && updatedParams[key] === 'false') || (key === 'sortBy' && updatedParams[key] === 'name') || (key === 'sortDir' && updatedParams[key] === 'asc')) {
        delete updatedParams[key]
      }
    }
    setSearchParams(updatedParams)
  }

  // Handlers for filter changes
  const handleSearchChange = (e) => {
    setSearch(e.target.value)
    updateUrlParams({ search: e.target.value })
  }
  const handleMinPriceChange = (e) => {
    setMinPrice(e.target.value)
    updateUrlParams({ minPrice: e.target.value })
  }
  const handleMaxPriceChange = (e) => {
    setMaxPrice(e.target.value)
    updateUrlParams({ maxPrice: e.target.value })
  }
  const handleOnSaleChange = (e) => {
    setOnSale(e.target.checked)
    updateUrlParams({ onSale: e.target.checked ? 'true' : 'false' })
  }
  const handleInStockChange = (e) => {
    setInStock(e.target.checked)
    updateUrlParams({ inStock: e.target.checked ? 'true' : 'false' })
  }
  const handleMinRatingChange = (e) => {
    setMinRating(e.target.value)
    updateUrlParams({ minRating: e.target.value })
  }
  const handleSortByChange = (e) => {
    setSortBy(e.target.value)
    updateUrlParams({ sortBy: e.target.value })
  }
  const handleSortDirChange = (e) => {
    setSortDir(e.target.value)
    updateUrlParams({ sortDir: e.target.value })
  }

  const handleClearFilters = () => {
    setSearch('')
    setMinPrice('')
    setMaxPrice('')
    setOnSale(false)
    setInStock(false)
    setMinRating('')
    setSortBy('name')
    setSortDir('asc')
    setSearchParams({}) // Clear all URL params
  }

  // Meat replacement logic (remains the same)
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

  if(loading) return <div className="text-center py-10">Loading products...</div>

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Filter Sidebar */}
        <div className="md:w-1/4 bg-white p-6 rounded-lg shadow-md h-fit sticky top-20">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Filters</h3>

          <div className="space-y-4">
            {/* Search */}
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">Search</label>
              <input
                type="text"
                id="search"
                className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                value={search}
                onChange={handleSearchChange}
                placeholder="Search products..."
              />
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price Range</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  className="w-1/2 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Min"
                  value={minPrice}
                  onChange={handleMinPriceChange}
                />
                <input
                  type="number"
                  className="w-1/2 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={handleMaxPriceChange}
                />
              </div>
            </div>

            {/* On Sale */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="onSale"
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                checked={onSale}
                onChange={handleOnSaleChange}
              />
              <label htmlFor="onSale" className="ml-2 block text-sm text-gray-900">On Sale</label>
            </div>

            {/* In Stock */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="inStock"
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                checked={inStock}
                onChange={handleInStockChange}
              />
              <label htmlFor="inStock" className="ml-2 block text-sm text-gray-900">In Stock</label>
            </div>

            {/* Minimum Rating */}
            <div>
              <label htmlFor="minRating" className="block text-sm font-medium text-gray-700 mb-1">Min. Rating</label>
              <select
                id="minRating"
                className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                value={minRating}
                onChange={handleMinRatingChange}
              >
                <option value="">Any</option>
                <option value="4">4 Stars & Up</option>
                <option value="3">3 Stars & Up</option>
                <option value="2">2 Stars & Up</option>
                <option value="1">1 Star & Up</option>
              </select>
            </div>

            {/* Clear Filters Button */}
            <button
              onClick={handleClearFilters}
              className="w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Product List */}
        <div className="md:w-3/4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl font-bold text-gray-800">
                {category ? category : 'Our Products'}
              </h2>
              {category && (
                <Link to="/products" className="text-sm text-blue-600 hover:underline">
                  &times; Clear Category
                </Link>
              )}
            </div>

            {/* Sorting */}
            <div className="flex items-center gap-2">
              <label htmlFor="sortBy" className="text-sm font-medium text-gray-700">Sort By:</label>
              <select
                id="sortBy"
                className="border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
                value={sortBy}
                onChange={handleSortByChange}
              >
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="averageRating">Rating</option>
              </select>
              <select
                id="sortDir"
                className="border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
                value={sortDir}
                onChange={handleSortDirChange}
              >
                <option value="asc">Asc</option>
                <option value="desc">Desc</option>
              </select>
            </div>
          </div>

          {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">Failed to load from API: {error} — showing sample data</div>}

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="text-center py-10 bg-white rounded-lg shadow">
              <h3 className="text-xl font-semibold">No products found matching your criteria.</h3>
              <p className="text-gray-600 mt-2">Try adjusting your filters or clearing them.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
