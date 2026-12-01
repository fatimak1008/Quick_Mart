import { createContext } from 'react'

// Shared cart state for the whole website. Filled by <CartProvider>.
const CartContext = createContext(null)

export default CartContext
