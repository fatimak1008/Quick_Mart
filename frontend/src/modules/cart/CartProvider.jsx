import { useEffect, useState } from 'react'
import CartContext from './CartContext'
import cartService from './cartService'

// Converts any error into a message we can show to the user
function getErrorMessage(error) {
  if (error.code === 'ERR_NETWORK') {
    return 'Cannot reach the server. Is the Django backend running?'
  }
  if (error.response?.status === 401) {
    return 'Please sign in to use your cart.'
  }
  if (error.response?.status === 404 && !error.response?.data?.detail) {
    return 'Cart API not found. Check the cart URLs in the backend.'
  }
  return error.response?.data?.detail || error.message || 'Something went wrong. Please try again.'
}

function CartProvider({ children }) {
  const [cart, setCart] = useState(null) // the cart object from the API
  const [loading, setLoading] = useState(true) // true only during the first load
  const [busy, setBusy] = useState(false) // true while add/update/remove is running
  const [error, setError] = useState('') // last error message ('' = no error)

  // Load the cart once, when the app starts
  useEffect(() => {
    cartService
      .getCart()
      .then((data) => setCart(data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false))
  }, [])

  // Runs one cart action (add / update / remove / clear).
  // Every action returns the updated cart, so we simply save it.
  // Returns true if it worked, false if it failed.
  async function runCartAction(action) {
    setBusy(true)
    setError('')
    try {
      const updatedCart = await action()
      setCart(updatedCart)
      return true
    } catch (err) {
      setError(getErrorMessage(err))
      return false
    } finally {
      setBusy(false)
    }
  }

  // Everything other components can use through useCart()
  const value = {
    cart,
    loading,
    busy,
    error,
    clearError: () => setError(''),
    addToCart: (productId, quantity = 1) =>
      runCartAction(() => cartService.addItem(productId, quantity)),
    updateQuantity: (itemId, quantity) =>
      runCartAction(() => cartService.updateItem(itemId, quantity)),
    removeFromCart: (itemId) => runCartAction(() => cartService.removeItem(itemId)),
    clearCart: () => runCartAction(() => cartService.clearCart()),
    getItemByProductId: (productId) =>
      cart?.items.find((item) => item.product.id === productId),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
