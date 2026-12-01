import { formatPrice, getMaxQuantity } from '../cartUtils'
import { TrashIcon } from './CartIcons'
import QuantitySelector from './QuantitySelector'

// One product row in the cart:  [image] name/unit  [- 2 +]  ₹64  [trash]
function CartItemRow({ item, disabled, onChangeQuantity, onRemoveClick }) {
  const { product, quantity } = item
  const maxQuantity = getMaxQuantity(product)

  function handleDecrease() {
    if (quantity === 1) {
      onRemoveClick(item) // going below 1 means "remove" -> ask for confirmation
    } else {
      onChangeQuantity(item.id, quantity - 1)
    }
  }

  function handleIncrease() {
    onChangeQuantity(item.id, quantity + 1)
  }

  return (
    <div className="cart-item">
      <div className="cart-item__image">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <span aria-hidden="true">{product.emoji || '🛒'}</span>
        )}
      </div>

      <div className="cart-item__info">
        <p className="cart-item__name">{product.name}</p>
        <p className="cart-item__meta">
          {product.unit ? `${product.unit} · ` : ''}
          {formatPrice(product.price)} each
        </p>
        {quantity >= maxQuantity && (
          <p className="cart-item__limit">Maximum quantity reached</p>
        )}
      </div>

      <QuantitySelector
        quantity={quantity}
        max={maxQuantity}
        disabled={disabled}
        onDecrease={handleDecrease}
        onIncrease={handleIncrease}
      />

      <p className="cart-item__total">{formatPrice(item.item_total)}</p>

      <button
        type="button"
        className="cart-item__remove"
        onClick={() => onRemoveClick(item)}
        disabled={disabled}
        aria-label={`Remove ${product.name}`}
      >
        <TrashIcon />
      </button>
    </div>
  )
}

export default CartItemRow
