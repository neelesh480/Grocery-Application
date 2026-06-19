import React from 'react'
import { Link } from 'react-router-dom'
import { Player } from '@lottiefiles/react-lottie-player' // Assuming LottiePlayer is available

// Category Data with updated icons and colors
const categories = [
  { name: 'Fruits', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ), color: 'bg-red-100' },
  { name: 'Vegetables', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21H6.737a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.737 10h4.764zm0 0V9.5a3.5 3.5 0 10-7 0V10m7 0a1 1 0 11-2 0 1 1 0 012 0zm-7 0a1 1 0 11-2 0 1 1 0 012 0z" />
    </svg>
  ), color: 'bg-green-100' },
  { name: 'Dairy', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5a2 2 0 01-2-2V7a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 01-2 2zm0 0a2 2 0 012 2v2a2 2 0 01-2 2m0 0H5a2 2 0 01-2-2v-2a2 2 0 012-2h14zm-9 4h2m-2 4h2" />
    </svg>
  ), color: 'bg-blue-100' },
  { name: 'Meat', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ), color: 'bg-red-200' },
  { name: 'Grains', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ), color: 'bg-yellow-100' },
  { name: 'Snacks', icon: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M10 12H8m4 0h2m4 0h2M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  ), color: 'bg-purple-100' },
]

// Feature Data with updated icons
const features = [
  {
    title: 'Freshness Guaranteed',
    description: 'We source from the best farms to ensure you get only the freshest produce.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Fast, Reliable Delivery',
    description: 'Get your groceries delivered to your doorstep in as little as 2 hours.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 00-1 1H9m4-1h4l-2 3m0 0l-2-3m2 3v-3" />
      </svg>
    ),
  },
  {
    title: 'Wide Variety',
    description: 'From organic vegetables to premium meats, we have everything you need.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
  },
]

// Promotional Banners Data
const promoBanners = [
  {
    id: 1,
    image: 'https://via.placeholder.com/1200x400?text=Fresh+Fruits+Sale',
    title: 'Fresh Fruits Sale!',
    subtitle: 'Up to 30% off on all seasonal fruits.',
    link: '/products?category=Fruits&onSale=true',
    bgColor: 'from-yellow-400 to-orange-500',
  },
  {
    id: 2,
    image: 'https://via.placeholder.com/1200x400?text=Organic+Vegetables',
    title: 'Organic Veggies Delivered',
    subtitle: 'Healthy and fresh, straight from the farm.',
    link: '/products?category=Vegetables',
    bgColor: 'from-green-400 to-blue-500',
  },
  {
    id: 3,
    image: 'https://via.placeholder.com/1200x400?text=Dairy+Delights',
    title: 'Dairy Delights',
    subtitle: 'Explore our range of fresh milk, cheese & yogurt.',
    link: '/products?category=Dairy',
    bgColor: 'from-blue-400 to-indigo-500',
  },
]

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-green-50 to-blue-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-600 to-blue-700 text-white py-24 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zm0 30v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM12 34v-4h-2v4H6v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4H6v2h4v4h2V6h4V4h-4z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg animate-fade-in-down">
            Your Fresh Groceries, Delivered to Your Door
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-90 animate-fade-in-up">
            Skip the lines and get high-quality, farm-fresh produce, dairy, meats, and pantry staples with ease.
          </p>
          <Link
            to="/products"
            className="inline-block bg-yellow-400 text-gray-900 font-bold py-4 px-10 rounded-full text-xl shadow-lg hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 animate-bounce-once"
          >
            Shop Now & Get 10% Off!
          </Link>
        </div>
      </section>

      {/* Promotional Carousel */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-10">Today's Top Deals</h2>
          {/* Swiper component will go here */}
          <div className="swiper-container">
            <div className="swiper-wrapper">
              {promoBanners.map(banner => (
                <div key={banner.id} className="swiper-slide rounded-xl overflow-hidden shadow-lg transform hover:scale-102 transition-transform duration-300">
                  <Link to={banner.link}>
                    <div className={`relative h-64 flex items-center justify-center text-white bg-gradient-to-r ${banner.bgColor}`}>
                      <img src={banner.image} alt={banner.title} className="absolute inset-0 w-full h-full object-cover opacity-50" />
                      <div className="relative z-10 text-center p-4">
                        <h3 className="text-4xl font-extrabold drop-shadow-md">{banner.title}</h3>
                        <p className="text-xl mt-2 drop-shadow-sm">{banner.subtitle}</p>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
            {/* Add Pagination */}
            <div className="swiper-pagination"></div>
            {/* Add Navigation */}
            <div className="swiper-button-next"></div>
            <div className="swiper-button-prev"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {features.map((feature) => (
              <div key={feature.title} className="p-8 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 transform group">
                <div className="text-5xl mb-6 flex justify-center items-center group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-12">Explore Our Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <Link
                to={`/products?category=${category.name}`}
                key={category.name}
                className={`flex flex-col items-center justify-center p-6 rounded-xl shadow-md ${category.color} hover:shadow-lg hover:-translate-y-1 transition-all duration-300 transform group`}
              >
                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <span className="font-semibold text-lg text-gray-800 group-hover:text-gray-900">{category.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
            {/* Step 1 */}
            <div className="flex flex-col items-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="bg-blue-500 text-white w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold mb-6 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Browse Products</h3>
              <p className="text-gray-600 leading-relaxed">Explore our wide range of categories and add your favorite items to the cart.</p>
            </div>
            {/* Step 2 */}
            <div className="flex flex-col items-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="bg-green-500 text-white w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold mb-6 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Place Your Order</h3>
              <p className="text-gray-600 leading-relaxed">Choose a delivery slot that works for you and complete your checkout in seconds.</p>
            </div>
            {/* Step 3 */}
            <div className="flex flex-col items-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="bg-purple-500 text-white w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold mb-6 shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Fast Delivery</h3>
              <p className="text-gray-600 leading-relaxed">Our team will pick, pack, and deliver your order with care, right to your door.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Stay Updated with Our Fresh Deals!</h2>
          <p className="text-xl mb-8 opacity-90">Subscribe to our newsletter for exclusive offers and the latest product updates.</p>
          <form className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 p-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button
              type="submit"
              className="bg-yellow-400 text-gray-900 font-bold py-4 px-8 rounded-full shadow-lg hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-105"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
