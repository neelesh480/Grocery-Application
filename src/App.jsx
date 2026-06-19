import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './Components/Layout'
import Home from './Components/Home'
import Products from './Components/Products'
import Cart from './Components/Cart'
import Login from './Components/Login'
import OrderHistory from './Components/OrderHistory'
import OrderConfirmation from './Components/OrderConfirmation'
import Profile from './Components/Profile'
import ProductDetails from './Components/ProductDetails' // New import

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetails />} /> {/* New Route */}
          <Route path="cart" element={<Cart />} />
          <Route path="login" element={<Login />} />
          <Route path="orders" element={<OrderHistory />} />
          <Route path="orders/:id" element={<OrderConfirmation />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
