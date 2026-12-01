import { useEffect } from 'react'
import { ArrowIcon, TrashIcon } from './CartIcons'

// Pop-up that asks "Remove Fresh milk?" (Figma screen "44 • Remove item confirmation")
function RemoveItemModal({ item, disabled, onCancel, onConfirm }) {
  // Close the pop-up when the user presses the Escape key
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown) // clean-up
  }, [onCancel])

  return (
    // Clicking the dark background closes the pop-up
    <div className="cart-modal-overlay" onClick={onCancel}>
      {/* stopPropagation: clicks INSIDE the white box must not close it */}
      <div
        className="cart-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="remove-item-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="remove-item-title" className="cart-modal__title">
          Remove {item.product.name}?
        </h2>
        <p className="cart-modal__text">This item will be removed from your cart.</p>

        <div className="cart-modal__actions">
          <button type="button" className="cart-btn cart-btn--soft" onClick={onCancel} disabled={disabled}>
            <ArrowIcon />
            Keep item
          </button>
          <button type="button" className="cart-btn cart-btn--primary" onClick={onConfirm} disabled={disabled}>
            <TrashIcon />
            Remove item
          </button>
        </div>
      </div>
    </div>
  )
}

export default RemoveItemModal
