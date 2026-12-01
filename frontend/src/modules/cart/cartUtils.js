import {
  DELIVERY_FEE,
  FREE_DELIVERY_ABOVE,
  HANDLING_FEE,
  MAX_QTY_PER_ITEM,
} from './cartConstants'

// Formats a number as Indian Rupees: 64 -> "₹64", 1234.5 -> "₹1,234.5"
const rupeeFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function formatPrice(amount) {
  // Django sends prices as strings ("32.00"), so convert to a number first
  return rupeeFormatter.format(Number(amount) || 0)
}

// Rounds to 2 decimal places (paise) to avoid values like 0.30000000000000004
export function roundMoney(value) {
  return Math.round(value * 100) / 100
}

// pluralize(1, 'item') -> "1 item",  pluralize(4, 'item') -> "4 items"
export function pluralize(count, word) {
  return `${count} ${count === 1 ? word : word + 's'}`
}

// Highest quantity allowed for a product: limited by stock AND by MAX_QTY_PER_ITEM
export function getMaxQuantity(product) {
  const stock = product.stock ?? MAX_QTY_PER_ITEM
  return Math.min(stock, MAX_QTY_PER_ITEM)
}

// Calculates every number shown in "Bill details".
// Used by the mock API. The real backend returns the same fields.
export function calculateCartTotals(items, discount = 0) {
  const subtotal = roundMoney(
    items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0),
  )
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  const isEmpty = subtotal === 0
  const deliveryFee = isEmpty || subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE
  const handlingFee = isEmpty ? 0 : HANDLING_FEE
  const total = roundMoney(Math.max(subtotal + deliveryFee + handlingFee - discount, 0))

  return {
    total_products: items.length,
    total_items: totalItems,
    subtotal,
    delivery_fee: deliveryFee,
    handling_fee: handlingFee,
    discount,
    total,
  }
}
