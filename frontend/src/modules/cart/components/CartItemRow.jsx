import { useState } from 'react'
import { formatPrice, getMaxQuantity } from '../utils/format'
import { ImageIcon, TrashIcon } from './CartIcons'
import QuantitySelector from './QuantitySelector'

// One product row (Figma component "Cart / item row")
function CartItemRow({ item, disabled, onChangeQuantity, onRemoveClick }) {
  const { product, quantity } = item
  const maxQuantity = getMaxQuantity(item)
  const [imageFailed, setImageFailed] = useState(false)

  function handleDecrease() {
    if (quantity === 1) {
      onRemoveClick(item) // below 1 means remove -> ask for confirmation
    } else {
      onChangeQuantity(item.id, quantity - 1)
    }
  }

  return (
    <div className="cart-item">
      <div className="cart-item__image">
        {product.image && !imageFailed ? (
          <img src={product.image} alt={product.name} onError={() => setImageFailed(true)} />
        ) : (
          <ImageIcon />
        )}
      </div>

      <div className="cart-item__info">
        <p className="cart-item__name" title={product.name}>
          {product.name}
        </p>
        <p className="cart-item__meta">
          {product.unit ? `${product.unit} · ` : ''}
          {formatPrice(product.price)} each
        </p>
        {quantity >= maxQuantity && <p className="cart-item__limit">Maximum quantity reached</p>}
      </div>

      <QuantitySelector
        quantity={quantity}
        max={maxQuantity}
        disabled={disabled}
        onDecrease={handleDecrease}
        onIncrease={() => onChangeQuantity(item.id, quantity + 1)}
      />

      <p className="cart-item__total">{formatPrice(item.item_total)}</p>

      <button
        type="button"
        className="cart-icon-btn cart-icon-btn--danger"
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
