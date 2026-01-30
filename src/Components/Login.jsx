import React, { useState } from 'react'
import auth from '../services/auth'
import { Link, useNavigate } from 'react-router-dom'
import { Player } from '@lottiefiles/react-lottie-player'

export default function Login(){
  const [identifier, setIdentifier] = useState('') // Can be email or mobile
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState(null)
  const navigate = useNavigate()

  async function submit(e){
    e.preventDefault()
    setMessage(null)
    try{
      const res = await auth.login(identifier, password) // Pass identifier directly
      if(res && res.token){
        localStorage.setItem('authToken', res.token)
        localStorage.setItem('authUser', JSON.stringify(res.user || {}))
        setMessage('Login successful! Redirecting...')
        navigate('/') // Redirect to home or dashboard
      } else {
        setMessage('Login returned no token (check backend response)')
      }
    }catch(err){
      setMessage('Login failed: ' + (err.message || 'Please check your credentials.'))
    }
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-w-4xl w-full">
        {/* Left Section - Lottie Animation */}
        <div className="md:w-1/2 bg-gradient-to-br from-green-100 to-blue-100 p-8 flex items-center justify-center">
          <Player
            autoplay
            loop
            src="https://lottie.host/97a8a892-1479-479e-a23a-412b04c8b377/3y0QyA4OaA.json" // A different, reliable public URL
            style={{ height: '300px', width: '300px' }}
          >
          </Player>
        </div>

        {/* Right Section - Login Form */}
        <div className="md:w-1/2 p-8 md:p-12">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-6 text-center">Welcome Back!</h2>
          <p className="text-gray-600 mb-8 text-center">Sign in to continue your grocery shopping.</p>

          <form onSubmit={submit} className="space-y-6">
            <div>
              <label htmlFor="identifier" className="block text-sm font-medium text-gray-700 mb-2">
                Email or Mobile Number
              </label>
              <input
                type="text"
                id="identifier"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                placeholder="Enter your email or mobile"
                value={identifier}
                onChange={e => setIdentifier(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <Link to="/forgot-password" className="font-medium text-blue-600 hover:text-blue-800">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-green-600 hover:bg-green-700 rounded-lg text-white font-semibold text-lg shadow-md transition duration-200 transform hover:scale-105"
            >
              Login
            </button>
          </form>

          {message && (
            <div className={`mt-6 p-3 rounded-lg text-center ${
              message.includes('successful') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {message}
            </div>
          )}

          <p className="mt-8 text-center text-gray-600 text-sm">
            Don't have an account?{' '}
            <Link to="/signup" className="font-medium text-blue-600 hover:text-blue-800">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
