import { useEffect, useState } from 'react'
import cartService from '../services/cartService'
import { getErrorMessage } from '../utils/format'
import CartContext from './CartContext'

// Holds the cart for the WHOLE website (header badge, product cards, cart, checkout).
// Wrap the app with it once, in main.jsx.
function CartProvider({ children }) {
  const [cart, setCart] = useState(null) // cart object from the API
  const [loading, setLoading] = useState(true) // first load only
  const [busy, setBusy] = useState(false) // an action is running
  const [error, setError] = useState('') // last error message
  const [needsLogin, setNeedsLogin] = useState(false) // API answered 401

  function handleError(err) {
    setNeedsLogin(err?.response?.status === 401)
    setError(getErrorMessage(err))
  }

  // Load the cart once when the website opens
  useEffect(() => {
    cartService
      .getCart()
      .then((data) => setCart(data))
      .catch(handleError)
      .finally(() => setLoading(false))
  }, [])

  // Runs one action; every action returns the full updated cart.
  // Returns true when it worked, false when it failed.
  async function runCartAction(action) {
    setBusy(true)
    setError('')
    try {
      const updatedCart = await action()
      setCart(updatedCart)
      setNeedsLogin(false)
      return true
    } catch (err) {
      handleError(err)
      return false
    } finally {
      setBusy(false)
    }
  }

  const value = {
    cart,
    loading,
    busy,
    error,
    needsLogin,
    itemCount: cart?.total_items ?? 0,
    clearError: () => setError(''),
    reloadCart: () => runCartAction(() => cartService.getCart()),
    addToCart: (productId, quantity = 1) =>
      runCartAction(() => cartService.addItem(productId, quantity)),
    updateQuantity: (itemId, quantity) =>
      runCartAction(() => cartService.updateItem(itemId, quantity)),
    removeFromCart: (itemId) => runCartAction(() => cartService.removeItem(itemId)),
    clearCart: () => runCartAction(() => cartService.clearCart()),
    applyCoupon: (code) => runCartAction(() => cartService.applyCoupon(code)),
    removeCoupon: () => runCartAction(() => cartService.removeCoupon()),
    getItemByProductId: (productId) => cart?.items.find((item) => item.product.id === productId),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
