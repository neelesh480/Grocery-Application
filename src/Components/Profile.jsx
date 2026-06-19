import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api' // Import the API service

export default function Profile() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    address: ''
  })
  const [message, setMessage] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchUserProfile = async () => {
      const token = localStorage.getItem('authToken')
      if (!token) {
        navigate('/login')
        return
      }
      try {
        const profile = await api.getUserProfile(token)
        setUser(profile)
        setFormData({
          name: profile.name || '',
          email: profile.email || '',
          phoneNumber: profile.phoneNumber || '',
          address: profile.address || ''
        })
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchUserProfile()
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('authUser') // Clear authUser from localStorage
    navigate('/login')
  }

  const handleEditToggle = () => {
    setEditMode(!editMode)
    // Reset form data if canceling edit
    if (editMode && user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phoneNumber: user.phoneNumber || '',
        address: user.address || ''
      })
    }
    setMessage(null) // Clear messages on toggle
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setMessage(null)
    const token = localStorage.getItem('authToken')
    if (!token) {
      navigate('/login')
      return
    }

    try {
      const updatedProfile = await api.updateUserProfile(formData, token)
      setUser(updatedProfile)
      localStorage.setItem('authUser', JSON.stringify(updatedProfile)) // Update localStorage
      setMessage({ type: 'success', text: 'Profile updated successfully!' })
      setEditMode(false)
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update profile: ' + err.message })
    }
  }

  if (loading) {
    return <div className="text-center py-10 text-lg font-semibold">Loading profile...</div>
  }

  if (error) {
    return <div className="text-center py-10 text-lg font-semibold text-red-600">Error: {error}</div>
  }

  if (!user) {
    return <div className="text-center py-10 text-lg font-semibold">No user data found. Please log in.</div>
  }

  return (
    <section className="max-w-3xl mx-auto p-4">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center gap-6 mb-8 border-b pb-6">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white text-5xl font-bold shadow-md">
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <h2 className="text-4xl font-extrabold text-gray-800">{user.name || 'User'}</h2>
            <p className="text-gray-600 text-lg">{user.email || 'No email provided'}</p>
          </div>
        </div>

        {message && (
          <div className={`mb-4 p-3 rounded-md text-center ${
            message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {message.text}
          </div>
        )}

        {!editMode ? (
          // View Mode
          <div className="space-y-5 text-gray-700 text-lg">
            <div className="flex items-center">
              <svg className="w-6 h-6 mr-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <span>{user.email || 'N/A'}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-6 h-6 mr-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              <span>{user.phoneNumber || 'N/A'}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-6 h-6 mr-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span>{user.address || 'N/A'}</span>
            </div>
          </div>
        ) : (
          // Edit Mode
          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                type="text"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              ></textarea>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 py-2 px-4 bg-green-600 hover:bg-green-700 rounded-lg text-white font-semibold shadow-md transition duration-200"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={handleEditToggle}
                className="flex-1 py-2 px-4 bg-gray-300 hover:bg-gray-400 rounded-lg text-gray-800 font-semibold shadow-md transition duration-200"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="mt-8 border-t pt-6 flex justify-end">
          {!editMode && (
            <button
              onClick={handleEditToggle}
              className="mr-3 py-2 px-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold shadow-md transition duration-200"
            >
              Edit Profile
            </button>
          )}
          <button
            onClick={handleLogout}
            className="py-2 px-4 bg-red-600 hover:bg-red-700 rounded-lg text-white font-semibold shadow-md transition duration-200"
          >
            Logout
          </button>
        </div>
      </div>
    </section>
  )
}
