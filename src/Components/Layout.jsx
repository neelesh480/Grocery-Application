import React, { useState, useEffect } from 'react'
import { useLocation, Outlet } from 'react-router-dom'
import NavBar from './NavBar'
import ChatWidget from './ChatWidget' // Import ChatWidget

const colors = [
  'rgba(147, 197, 253, 0.3)', // Light Blue
  'rgba(167, 243, 208, 0.3)', // Light Green
  'rgba(253, 224, 71, 0.2)',  // Light Yellow
  'rgba(252, 165, 165, 0.2)', // Light Red
]

export default function Layout() {
  const location = useLocation()
  const isHomePage = location.pathname === '/'
  const [position, setPosition] = useState({ x: -1000, y: -1000 })
  const [colorIndex, setColorIndex] = useState(0)

  console.log("Layout component rendering..."); // Added log

  useEffect(() => {
    console.log("Layout component mounted."); // Added log
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const interval = setInterval(() => {
      setColorIndex((prevIndex) => (prevIndex + 1) % colors.length)
    }, 3000) // Change color every 3 seconds

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearInterval(interval)
    }
  }, [])

  const spotlightStyle = {
    left: `${position.x}px`,
    top: `${position.y}px`,
    background: `radial-gradient(circle at center, ${colors[colorIndex]} 0%, rgba(0, 0, 0, 0) 70%)`,
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Interactive Spotlight */}
      <div className="mouse-gradient-spotlight" style={spotlightStyle}></div>

      <NavBar />
      <main className={isHomePage ? '' : 'p-6'}>
        <Outlet />
      </main>
      <ChatWidget /> {/* Add ChatWidget here */}
    </div>
  )
}
