import { useContext } from 'react'
import CartContext from './CartContext'

// const { cart, addToCart, ... } = useCart()
export default function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside <CartProvider>. Check main.jsx.')
  }
  return context
}
