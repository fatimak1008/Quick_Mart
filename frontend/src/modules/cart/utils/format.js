// Formats a number as Indian Rupees: 64 -> "₹64", 1234.5 -> "₹1,234.5"
const rupeeFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function formatPrice(amount) {
  // Django sends money as strings ("32.00"), so convert to a number first
  return rupeeFormatter.format(Number(amount) || 0)
}

// pluralize(1, 'item') -> "1 item",  pluralize(4, 'item') -> "4 items"
export function pluralize(count, word) {
  return `${count} ${count === 1 ? word : word + 's'}`
}

// Highest quantity allowed for a cart item, as sent by the API.
// The backend decides it (stock + per-order limit).
export function getMaxQuantity(item) {
  return item.max_quantity ?? item.product?.stock ?? Infinity
}

// Turns any API error into a message for the user
export function getErrorMessage(error) {
  if (error?.code === 'ERR_NETWORK') {
    return 'Cannot reach the server. Please check your connection and try again.'
  }
  if (error?.response?.status === 401) {
    return 'Please sign in to use your cart.'
  }
  if (error?.response?.status === 404 && !error.response?.data?.detail) {
    return 'This service is not available yet.'
  }
  return error?.response?.data?.detail || error?.message || 'Something went wrong. Please try again.'
}
