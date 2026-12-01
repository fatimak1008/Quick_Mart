import { Link } from 'react-router-dom'
import { CART_ROUTES } from '../config/cartConfig'
import addressService from '../services/addressService'
import useApiData from '../utils/useApiData'
import { EditIcon, PinIcon, PlusIcon } from './CartIcons'

// "Delivery address" section - default address from the User Profile API
function DeliveryAddress() {
  const { data: address, loading, error } = useApiData(addressService.getDefaultAddress)

  let content
  if (loading) {
    content = <p className="cart-section__muted">Loading address...</p>
  } else if (error) {
    content = <p className="cart-section__muted">Could not load your address.</p>
  } else if (!address) {
    content = (
      <Link to={CART_ROUTES.addresses} className="cart-btn cart-btn--soft">
        <PlusIcon />
        Add address
      </Link>
    )
  } else {
    const text = [address.address_line, address.city].filter(Boolean).join(', ')
    content = (
      <div className="cart-address">
        <PinIcon />
        <span className="cart-address__text">
          {address.label ? `${address.label} · ` : ''}
          {text}
        </span>
        <Link to={CART_ROUTES.addresses} className="cart-icon-btn" aria-label="Change delivery address">
          <EditIcon />
        </Link>
      </div>
    )
  }

  return (
    <section className="cart-section" aria-labelledby="cart-address-title">
      <h3 id="cart-address-title" className="cart-section__title">
        Delivery address
      </h3>
      {content}
    </section>
  )
}

export default DeliveryAddress
