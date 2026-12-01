import '../cart.css'
import { getMaxQuantity } from '../cartUtils'
import useCart from '../useCart'
import QuantitySelector from './QuantitySelector'

// Reusable button for OTHER modules (product cards, product details, search results...).
// Usage:  <AddToCartButton product={product} />
// - Not in cart  -> shows "Add"
// - Already in cart -> shows the  [- 2 +]  selector
function AddToCartButton({ product }) {
  const { busy, addToCart, updateQuantity, removeFromCart, getItemByProductId } = useCart()
  const cartItem = getItemByProductId(product.id)
  const outOfStock = product.stock === 0

  if (!cartItem) {
    return (
      <button
        type="button"
        className="cart-btn cart-btn--primary cart-add-btn"
        onClick={() => addToCart(product.id)}
        disabled={busy || outOfStock}
      >
        {outOfStock ? 'Out of stock' : 'Add'}
      </button>
    )
  }

  function handleDecrease() {
    if (cartItem.quantity === 1) {
      removeFromCart(cartItem.id)
    } else {
      updateQuantity(cartItem.id, cartItem.quantity - 1)
    }
  }

  return (
    <QuantitySelector
      quantity={cartItem.quantity}
      max={getMaxQuantity(product)}
      disabled={busy}
      onDecrease={handleDecrease}
      onIncrease={() => updateQuantity(cartItem.id, cartItem.quantity + 1)}
    />
  )
}

export default AddToCartButton
