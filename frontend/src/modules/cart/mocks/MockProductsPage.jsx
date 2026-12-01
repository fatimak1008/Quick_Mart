// ------------------------------------------------------------
// DEVELOPMENT-ONLY page at /cart-test (registered only in mock mode).
// Stands in for the Products module so the cart can be tested end to end.
// ------------------------------------------------------------
import { Link } from 'react-router-dom'
import AddToCartButton from '../components/AddToCartButton'
import CartBadgeLink from '../components/CartBadgeLink'
import { CART_ROUTES } from '../config/cartConfig'
import useCart from '../context/useCart'
import { formatPrice } from '../utils/format'
import { MOCK_PRODUCTS } from './mockData'

function MockProductsPage() {
  const { error, clearError } = useCart()

  return (
    <div className="cart-screen">
      <main className="cart-page">
        <div className="cart-page__header">
          <div>
            <h1 className="cart-page__title">Test products</h1>
            <p className="cart-page__subtitle">
              Development only (mock mode) · <Link to={CART_ROUTES.cart}>Go to cart →</Link>
            </p>
          </div>
          <CartBadgeLink />
        </div>

        {error && (
          <div className="cart-error" role="alert">
            <span>{error}</span>
            <button type="button" className="cart-error__close" onClick={clearError} aria-label="Close message">
              ×
            </button>
          </div>
        )}

        <div className="cart-test-grid">
          {MOCK_PRODUCTS.map((product) => (
            <div key={product.id} className="cart-panel cart-test-card">
              <img className="cart-test-card__image" src={product.image} alt={product.name} />
              <p className="cart-item__name">{product.name}</p>
              <p className="cart-item__meta">
                {product.unit} · {formatPrice(product.price)} · stock {product.stock}
              </p>
              <AddToCartButton product={product} />
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default MockProductsPage
