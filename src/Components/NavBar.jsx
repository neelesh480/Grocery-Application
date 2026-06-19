import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function NavBar(){
  const { items } = useCart()
  const [groceryCoins, setGroceryCoins] = useState(0)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState('')
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const navigate = useNavigate()
  const dropdownRef = useRef(null)
  const cartIconRef = useRef(null) // Ref for cart icon animation

  // Effect to check login status and fetch user data
  useEffect(() => {
    const token = localStorage.getItem('authToken')
    const user = localStorage.getItem('authUser')

    if (token && user) {
      setIsLoggedIn(true)
      const parsedUser = JSON.parse(user)
      setUserName(parsedUser.name || 'User')
    } else {
      setIsLoggedIn(false)
      setUserName('')
    }

    const savedCoins = localStorage.getItem('groceryCoins')
    setGroceryCoins(savedCoins ? parseFloat(savedCoins) : 125) // Default for demo
  }, [location.pathname]) // Re-check on route change

  // Effect to handle clicks outside the dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [dropdownRef])

  // Cart animation effect
  useEffect(() => {
    if (items.length > 0 && cartIconRef.current) {
      cartIconRef.current.classList.add('animate-wiggle')
      const timer = setTimeout(() => {
        cartIconRef.current.classList.remove('animate-wiggle')
      }, 500) // Duration of wiggle animation
      return () => clearTimeout(timer)
    }
  }, [items.length])

  const handleLogout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('authUser')
    setIsLoggedIn(false)
    setUserName('')
    setIsDropdownOpen(false)
    navigate('/login')
  }

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-3xl font-extrabold text-green-600 hover:text-green-700 transition-colors">
              FreshCart
            </Link>
          </div>

          <div className="hidden sm:flex sm:items-center sm:ml-6">
            <nav className="flex space-x-6 items-center">
              <Link to="/products" className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-base font-medium transition-colors">Products</Link>
              <Link to="/orders" className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-base font-medium transition-colors">Orders</Link>

              {isLoggedIn ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-2 bg-green-100 hover:bg-green-200 px-4 py-2 rounded-full text-base font-semibold text-green-800 transition-colors shadow-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                    Hi, {userName.split(' ')[0]}
                    <svg className={`w-4 h-4 text-green-600 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 z-50">
                      <Link to="/profile" onClick={() => setIsDropdownOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">My Profile</Link>
                      <button onClick={handleLogout} className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">Logout</button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-base font-medium transition-colors">Login</Link>
              )}
            </nav>

            <div className="ml-6 flex items-center gap-4">
              {isLoggedIn && (
                <div className="flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                  </svg>
                  {groceryCoins.toFixed(2)} Coins
                </div>
              )}

              <Link to="/cart" className="relative p-2 rounded-full text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors" ref={cartIconRef}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {items.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs font-bold border-2 border-white">
                    {items.length}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
