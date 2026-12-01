import useCart from '../context/useCart'
import { getMaxQuantity } from '../utils/format'
import QuantitySelector from './QuantitySelector'

// For OTHER modules' product cards / product details / search results:
//   import { AddToCartButton } from '../cart'
//   <AddToCartButton product={product} />
// Not in cart -> "Add" button.  In cart -> [- 2 +] selector.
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
    if (cartItem.quantity === 1) removeFromCart(cartItem.id)
    else updateQuantity(cartItem.id, cartItem.quantity - 1)
  }

  return (
    <QuantitySelector
      quantity={cartItem.quantity}
      max={getMaxQuantity(cartItem)}
      disabled={busy}
      onDecrease={handleDecrease}
      onIncrease={() => updateQuantity(cartItem.id, cartItem.quantity + 1)}
    />
  )
}

export default AddToCartButton
