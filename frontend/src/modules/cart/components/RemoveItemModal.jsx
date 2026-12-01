import { useEffect, useRef } from 'react'
import { ArrowIcon, TrashIcon } from './CartIcons'

// Figma frame "44 • Remove item confirmation"
function RemoveItemModal({ item, disabled, onCancel, onConfirm }) {
  const keepButtonRef = useRef(null)

  useEffect(() => {
    // Escape closes the pop-up
    function handleKeyDown(event) {
      if (event.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', handleKeyDown)

    // Stop the page behind the pop-up from scrolling
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Put keyboard focus on the safe action
    keepButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onCancel])

  return (
    <div className="cart-modal-overlay" onClick={onCancel}>
      <div
        className="cart-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-remove-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="cart-remove-title" className="cart-modal__title">
          Remove {item.product.name}?
        </h2>
        <p className="cart-modal__text">This item will be removed from your cart.</p>

        <div className="cart-modal__actions">
          <button
            ref={keepButtonRef}
            type="button"
            className="cart-btn cart-btn--soft"
            onClick={onCancel}
            disabled={disabled}
          >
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
