import React from 'react'
import { Link } from 'react-router-dom'

// Category Data
const categories = [
  { name: 'Fruits', icon: '🍎' },
  { name: 'Vegetables', icon: '🥦' },
  { name: 'Dairy', icon: '🥛' },
  { name: 'Meat', icon: '🥩' },
  { name: 'Grains', icon: '🍞' },
  { name: 'Snacks', icon: '🍿' },
]

// Feature Data
const features = [
  {
    title: 'Freshness Guaranteed',
    description: 'We source from the best farms to ensure you get only the freshest produce.',
    icon: '🌿',
  },
  {
    title: 'Fast, Reliable Delivery',
    description: 'Get your groceries delivered to your doorstep in as little as 2 hours.',
    icon: '🚚',
  },
  {
    title: 'Wide Variety',
    description: 'From organic vegetables to premium meats, we have everything you need.',
    icon: '🛍️',
  },
]

export default function Home() {
  return (
    <div className="bg-green-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-500 to-blue-500 text-white py-20 px-4 text-center">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            Your Daily Groceries, Delivered Fresh
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Skip the lines and get high-quality, fresh groceries delivered right to your door. Healthy eating has never been easier.
          </p>
          <Link
            to="/products"
            className="bg-white text-green-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-100 transition-transform transform hover:scale-105"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Why Choose Us?</h2>
          <p className="text-gray-600 mb-12">The best of nature, delivered with care.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="p-8 bg-gray-50 rounded-lg shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">What We Offer</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Link
                to={`/products?category=${category.name}`}
                key={category.name}
                className="flex items-center gap-3 bg-white p-4 rounded-full shadow-md hover:bg-blue-500 hover:text-white transition-colors cursor-pointer"
              >
                <span className="text-2xl">{category.icon}</span>
                <span className="font-semibold">{category.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Step 1 */}
            <div className="flex flex-col items-center">
              <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4">1</div>
              <h3 className="text-xl font-semibold mb-2">Browse Products</h3>
              <p className="text-gray-600">Explore our wide range of categories and add your favorite items to the cart.</p>
            </div>
            {/* Step 2 */}
            <div className="flex flex-col items-center">
              <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4">2</div>
              <h3 className="text-xl font-semibold mb-2">Place Your Order</h3>
              <p className="text-gray-600">Choose a delivery slot that works for you and complete your checkout in seconds.</p>
            </div>
            {/* Step 3 */}
            <div className="flex flex-col items-center">
              <div className="bg-purple-100 text-purple-600 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4">3</div>
              <h3 className="text-xl font-semibold mb-2">Get Fast Delivery</h3>
              <p className="text-gray-600">Our team will pick, pack, and deliver your order with care, right to your door.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
