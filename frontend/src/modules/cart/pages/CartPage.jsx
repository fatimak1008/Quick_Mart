import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CART_ROUTES } from '../config/cartConfig'
import useCart from '../context/useCart'
import { pluralize } from '../utils/format'
import { PlusIcon } from '../components/CartIcons'
import CartItemRow from '../components/CartItemRow'
import CartSummary from '../components/CartSummary'
import CouponBox from '../components/CouponBox'
import DeliveryAddress from '../components/DeliveryAddress'
import DeliveryEta from '../components/DeliveryEta'
import EmptyCart from '../components/EmptyCart'
import RemoveItemModal from '../components/RemoveItemModal'

function ErrorBanner({ message, needsLogin, onClose }) {
  return (
    <div className="cart-error" role="alert">
      <span>
        {message}
        {needsLogin && (
          <>
            {' '}
            <Link to={CART_ROUTES.login}>Sign in</Link>
          </>
        )}
      </span>
      {onClose && (
        <button type="button" className="cart-error__close" onClick={onClose} aria-label="Close message">
          ×
        </button>
      )}
    </div>
  )
}

// Cart page at /cart (Figma frame "03 • Cart and checkout").
// Rendered inside the website layout (header/footer come from the app).
function CartPage() {
  const { cart, loading, busy, error, needsLogin, clearError, updateQuantity, removeFromCart } = useCart()
  const [itemToRemove, setItemToRemove] = useState(null)
  const navigate = useNavigate()

  async function handleConfirmRemove() {
    const success = await removeFromCart(itemToRemove.id)
    if (success) setItemToRemove(null)
  }

  let content
  if (loading) {
    content = (
      <p className="cart-status" role="status">
        Loading your cart...
      </p>
    )
  } else if (!cart) {
    content = <ErrorBanner message={error || 'Could not load your cart.'} needsLogin={needsLogin} />
  } else if (cart.items.length === 0) {
    content = (
      <>
        {error && <ErrorBanner message={error} needsLogin={needsLogin} onClose={clearError} />}
        <EmptyCart />
      </>
    )
  } else {
    content = (
      <>
        <div className="cart-page__header">
          <div>
            <h1 className="cart-page__title">Your cart</h1>
            <p className="cart-page__subtitle">
              {pluralize(cart.total_products, 'product')} · {pluralize(cart.total_items, 'item')}
            </p>
          </div>
        </div>

        {error && <ErrorBanner message={error} needsLogin={needsLogin} onClose={clearError} />}

        <div className="cart-layout">
          <section className="cart-panel cart-items" aria-labelledby="cart-bag-title">
            <div className="cart-items__heading">
              <h2 id="cart-bag-title">Shopping bag</h2>
              <Link to={CART_ROUTES.products} className="cart-btn cart-btn--soft">
                <PlusIcon />
                Add items
              </Link>
            </div>

            <div className="cart-items__list">
              {cart.items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  disabled={busy}
                  onChangeQuantity={updateQuantity}
                  onRemoveClick={setItemToRemove}
                />
              ))}
            </div>

            <DeliveryAddress />
            <CouponBox />
          </section>

          <CartSummary cart={cart} disabled={busy} onCheckout={() => navigate(CART_ROUTES.checkout)} />
        </div>
      </>
    )
  }

  return (
    <div className="cart-screen">
      <main className="cart-page">
        <DeliveryEta />
        {content}
      </main>

      {itemToRemove && (
        <RemoveItemModal
          item={itemToRemove}
          disabled={busy}
          onCancel={() => setItemToRemove(null)}
          onConfirm={handleConfirmRemove}
        />
      )}
    </div>
  )
}

export default CartPage
