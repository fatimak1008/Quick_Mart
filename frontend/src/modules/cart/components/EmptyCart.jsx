import { Link } from 'react-router-dom'
import { CartIcon, PlusIcon } from './CartIcons'

// Shown when the cart has no items (Figma screen "43 • Empty cart")
function EmptyCart() {
  return (
    <div className="cart-empty">
      <div className="cart-empty__icon">
        <CartIcon size={40} />
      </div>
      <h1 className="cart-empty__title">Your cart is empty</h1>
      <p className="cart-empty__text">Explore fresh groceries and add your favourites.</p>
      <Link to="/" className="cart-btn cart-btn--primary">
        <PlusIcon />
        Start shopping
      </Link>
    </div>
  )
}

export default EmptyCart
