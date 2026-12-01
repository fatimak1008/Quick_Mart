import { FREE_DELIVERY_ABOVE } from '../cartConstants'
import { formatPrice } from '../cartUtils'
import { ArrowIcon } from './CartIcons'

// One line of the bill:  "Delivery fee ........ ₹15"
function SummaryRow({ label, value }) {
  return (
    <div className="cart-summary__row">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}

// The "Bill details" box on the right side of the cart page
function CartSummary({ cart, disabled, onCheckout }) {
  const amountForFreeDelivery = FREE_DELIVERY_ABOVE - Number(cart.subtotal)
  const deliveryFee = Number(cart.delivery_fee)
  const discount = Number(cart.discount)

  return (
    <aside className="cart-summary">
      <h2 className="cart-summary__title">Bill details</h2>

      <SummaryRow label="Item subtotal" value={formatPrice(cart.subtotal)} />
      <SummaryRow
        label="Delivery fee"
        value={deliveryFee === 0 ? <span className="cart-free">FREE</span> : formatPrice(deliveryFee)}
      />
      <SummaryRow label="Handling fee" value={formatPrice(cart.handling_fee)} />
      <SummaryRow
        label="Discount"
        value={discount > 0 ? `− ${formatPrice(discount)}` : formatPrice(0)}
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

      <button
        type="button"
        className="cart-btn cart-btn--primary"
        onClick={onCheckout}
        disabled={disabled}
      >
        <ArrowIcon />
        Proceed to payment
      </button>

      <p className="cart-summary__note">All prices inclusive of applicable taxes</p>
    </aside>
  )
}

export default CartSummary
