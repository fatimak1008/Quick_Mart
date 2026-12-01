// ------------------------------------------------------------
// TEMPORARY test page at /cart-test
// Lets you add sample products to the cart before the Products module exists.
// DELETE this file (and its route in App.jsx) when real product pages are ready.
// ------------------------------------------------------------
import { Link } from 'react-router-dom'
import '../cart.css'
import { formatPrice } from '../cartUtils'
import { SAMPLE_PRODUCTS } from '../mockCartApi'
import useCart from '../useCart'
import AddToCartButton from '../components/AddToCartButton'

function CartTestPage() {
  const { cart, error, clearError } = useCart()

  return (
    <main className="cart-page">
      <h1 className="cart-page__title">Cart test page</h1>
      <p className="cart-page__subtitle">
        Items in cart: {cart ? cart.total_items : 0} · <Link to="/cart">Go to cart →</Link>
      </p>

      {error && (
        <div className="cart-error" role="alert">
          <span>{error}</span>
          <button type="button" className="cart-error__close" onClick={clearError} aria-label="Close message">
            ×
          </button>
        </div>
      )}

      <div className="cart-test-grid">
        {SAMPLE_PRODUCTS.map((product) => (
          <div key={product.id} className="cart-test-card">
            <div className="cart-test-card__emoji">{product.emoji}</div>
            <p className="cart-item__name">{product.name}</p>
            <p className="cart-item__meta">
              {product.unit} · {formatPrice(product.price)} · stock {product.stock}
            </p>
            <AddToCartButton product={product} />
          </div>
        ))}
      </div>
    </main>
  )
}

export default CartTestPage
