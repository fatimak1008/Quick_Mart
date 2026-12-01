import { MinusIcon, PlusIcon } from './CartIcons'

// The green  [ -  2  + ]  box.
// It does not change anything itself - it only tells the parent
// "minus was clicked" / "plus was clicked" through the onDecrease / onIncrease props.
function QuantitySelector({ quantity, max, disabled, onDecrease, onIncrease }) {
  return (
    <div className="cart-qty">
      <button
        type="button"
        className="cart-qty__btn"
        onClick={onDecrease}
        disabled={disabled}
        aria-label="Decrease quantity"
      >
        <MinusIcon />
      </button>

      <span className="cart-qty__value">{quantity}</span>

      <button
        type="button"
        className="cart-qty__btn"
        onClick={onIncrease}
        disabled={disabled || quantity >= max}
        aria-label="Increase quantity"
      >
        <PlusIcon />
      </button>
    </div>
  )
}

export default QuantitySelector
