import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../cart.css'
import { pluralize } from '../cartUtils'
import useCart from '../useCart'
import { PlusIcon } from '../components/CartIcons'
import CartItemRow from '../components/CartItemRow'
import CartSummary from '../components/CartSummary'
import EmptyCart from '../components/EmptyCart'
import RemoveItemModal from '../components/RemoveItemModal'

// The full cart page at /cart  (Figma screen "03 • Cart and checkout")
function CartPage() {
  const { cart, loading, busy, error, clearError, updateQuantity, removeFromCart } = useCart()
  const [itemToRemove, setItemToRemove] = useState(null) // item shown in the pop-up (null = closed)
  const navigate = useNavigate()

  async function handleConfirmRemove() {
    const success = await removeFromCart(itemToRemove.id)
    if (success) setItemToRemove(null) // close the pop-up only if removing worked
  }

  // 1) Still loading the first time
  if (loading) {
    return (
      <main className="cart-page">
        <p className="cart-status">Loading your cart...</p>
      </main>
    )
  }

  // 2) Loading failed (for example: server is off, or user is not logged in)
  if (!cart) {
    return (
      <main className="cart-page">
        <p className="cart-error" role="alert">{error || 'Could not load your cart.'}</p>
      </main>
    )
  }

  // 3) Cart is empty
  if (cart.items.length === 0) {
    return (
      <main className="cart-page">
        <EmptyCart />
      </main>
    )
  }

  // 4) Cart has items
  return (
    <main className="cart-page">
      <h1 className="cart-page__title">Your cart</h1>
      <p className="cart-page__subtitle">
        {pluralize(cart.total_products, 'product')} · {pluralize(cart.total_items, 'item')}
      </p>

      {error && (
        <div className="cart-error" role="alert">
          <span>{error}</span>
          <button type="button" className="cart-error__close" onClick={clearError} aria-label="Close message">
            ×
          </button>
        </div>
      )}

      <div className="cart-layout">
        <section className="cart-items">
          <div className="cart-items__heading">
            <h2>Shopping bag</h2>
            <Link to="/" className="cart-btn cart-btn--soft">
              <PlusIcon />
              Add items
            </Link>
          </div>

          {cart.items.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              disabled={busy}
              onChangeQuantity={updateQuantity}
              onRemoveClick={setItemToRemove}
            />
          ))}

          {/* "Delivery address" (Checkout / Profile module) and "Apply coupon"
              (Offers module) sections from Figma are added here by those owners. */}
        </section>

        <CartSummary cart={cart} disabled={busy} onCheckout={() => navigate('/checkout')} />
      </div>

      {itemToRemove && (
        <RemoveItemModal
          item={itemToRemove}
          disabled={busy}
          onCancel={() => setItemToRemove(null)}
          onConfirm={handleConfirmRemove}
        />
      )}
    </main>
  )
}

export default CartPage
