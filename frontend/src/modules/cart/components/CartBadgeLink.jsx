import { Link } from 'react-router-dom'
import { CART_ROUTES } from '../config/cartConfig'
import useCart from '../context/useCart'
import { pluralize } from '../utils/format'
import { CartIcon } from './CartIcons'

// Cart button with item count for the website header (Homepage module):
//   import { CartBadgeLink } from '../cart'
//   <CartBadgeLink />
function CartBadgeLink() {
  const { itemCount } = useCart()

  return (
    <Link to={CART_ROUTES.cart} className="cart-badge-link" aria-label={`Cart, ${pluralize(itemCount, 'item')}`}>
      <CartIcon size={22} />
      <span>Cart</span>
      {itemCount > 0 && <span className="cart-badge-link__count">{itemCount}</span>}
    </Link>
  )
}

export default CartBadgeLink
