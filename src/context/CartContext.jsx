import React, { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export function CartProvider({ children }){
  const [items, setItems] = useState(()=>{
    try{ const raw = localStorage.getItem('cart'); return raw ? JSON.parse(raw) : [] }catch(e){ return [] }
  })
  const [cartAnimationTrigger, setCartAnimationTrigger] = useState(0) // New state for animation trigger

  useEffect(()=>{ try{ localStorage.setItem('cart', JSON.stringify(items)) }catch(e){} }, [items])

  const triggerCartAnimation = () => {
    setCartAnimationTrigger(prev => prev + 1) // Increment to trigger animation
  }

  function add(item){
    // item should include id, name, price, currency (optional)
    setItems(prev => {
      // if same product and same currency, increment quantity
      const foundIdx = prev.findIndex(x => x.id === item.id && (x.currency || '') === (item.currency || ''))
      if(foundIdx !== -1){
        const copy = [...prev]
        copy[foundIdx] = { ...copy[foundIdx], quantity: (copy[foundIdx].quantity || 1) + (item.quantity || 1) }
        return copy
      }
      return [...prev, { ...item, quantity: item.quantity || 1 }]
    })
    triggerCartAnimation() // Trigger animation on add
  }
  function updateQuantity(index, quantity){
    setItems(prev => prev.map((it,i)=> i===index ? { ...it, quantity } : it))
  }
  function remove(index){ setItems(prev => prev.filter((_,i)=>i!==index)) }
  function clear(){ setItems([]) }

  return (
    <CartContext.Provider value={{ items, add, updateQuantity, remove, clear, cartAnimationTrigger }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(){ return useContext(CartContext) }
