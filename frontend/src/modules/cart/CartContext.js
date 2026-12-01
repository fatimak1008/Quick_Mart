import { createContext } from 'react'

// The shared "box" that holds the cart data so ANY component can read it.
// The value inside the box is filled by <CartProvider>.
const CartContext = createContext(null)

export default CartContext
