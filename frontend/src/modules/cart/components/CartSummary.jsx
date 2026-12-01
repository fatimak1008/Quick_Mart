import { formatPrice } from '../utils/format'
import { ArrowIcon } from './CartIcons'

function SummaryRow({ label, value, highlight }) {
  return (
    <div className={`cart-summary__row${highlight ? ' cart-summary__row--highlight' : ''}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}

// "Bill details" box (Figma frame 03, right side).
// Every number is shown exactly as the cart API sends it.
function CartSummary({ cart, disabled, onCheckout }) {
  const deliveryFee = Number(cart.delivery_fee)
  const discount = Number(cart.discount)
  const freeDeliveryAbove = Number(cart.free_delivery_above)
  const amountForFreeDelivery = freeDeliveryAbove ? freeDeliveryAbove - Number(cart.subtotal) : 0

  return (
    <aside className="cart-panel cart-summary" aria-label="Bill details">
      <h2 className="cart-summary__title">Bill details</h2>

      <SummaryRow label="Item subtotal" value={formatPrice(cart.subtotal)} />
      <SummaryRow
        label="Delivery fee"
        value={deliveryFee === 0 ? <span className="cart-free">FREE</span> : formatPrice(deliveryFee)}
      />
      <SummaryRow label="Handling fee" value={formatPrice(cart.handling_fee)} />
      <SummaryRow
        label={cart.coupon_code ? `Discount (${cart.coupon_code})` : 'Discount'}
        value={discount > 0 ? `− ${formatPrice(discount)}` : formatPrice(0)}
        highlight={discount > 0}
      />

      {amountForFreeDelivery > 0 && (
        <p className="cart-summary__hint">
          Add {formatPrice(amountForFreeDelivery)} more for FREE delivery
        </p>
      )}

      <div className="cart-summary__row cart-summary__row--total">
        <span>Total payable</span>
        <span>{formatPrice(cart.total)}</span>
      </div>

      <button type="button" className="cart-btn cart-btn--primary" onClick={onCheckout} disabled={disabled}>
        <ArrowIcon />
        Proceed to payment
      </button>

      <p className="cart-summary__note">All prices inclusive of applicable taxes</p>
    </aside>
  )
}

export default CartSummary
