import { useState } from 'react'
import useCart from '../context/useCart'
import { formatPrice } from '../utils/format'
import { ArrowIcon, CloseIcon } from './CartIcons'

// "Apply coupon" section. The cart API validates the code (with the Offers module)
// and returns the cart with the new discount.
function CouponBox() {
  const { cart, busy, applyCoupon, removeCoupon } = useCart()
  const [code, setCode] = useState('')

  async function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    if (!code.trim()) return
    const success = await applyCoupon(code.trim())
    if (success) setCode('')
  }

  return (
    <section className="cart-section" aria-labelledby="cart-coupon-title">
      <h3 id="cart-coupon-title" className="cart-section__title cart-section__title--sm">
        Apply coupon
      </h3>

      {cart.coupon_code ? (
        <div className="cart-coupon-applied">
          <span>
            <strong>{cart.coupon_code}</strong> applied · you save {formatPrice(cart.discount)}
          </span>
          <button
            type="button"
            className="cart-icon-btn"
            onClick={removeCoupon}
            disabled={busy}
            aria-label="Remove coupon"
          >
            <CloseIcon />
          </button>
        </div>
      ) : (
        <form className="cart-coupon" onSubmit={handleSubmit}>
          <label htmlFor="cart-coupon-input" className="cart-visually-hidden">
            Promo code
          </label>
          <input
            id="cart-coupon-input"
            className="cart-input"
            type="text"
            placeholder="Enter promo code"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            disabled={busy}
            autoComplete="off"
          />
          <button type="submit" className="cart-btn cart-btn--soft" disabled={busy || !code.trim()}>
            <ArrowIcon />
            Apply
          </button>
        </form>
      )}
    </section>
  )
}

export default CouponBox
