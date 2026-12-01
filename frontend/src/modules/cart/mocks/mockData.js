// ------------------------------------------------------------
// DEVELOPMENT-ONLY data for the mock API (VITE_USE_MOCK_CART=true).
// It imitates what the backend modules will return. Real data comes
// from the APIs when mock mode is off - components never import this file.
// ------------------------------------------------------------

// Builds a small image (emoji on SVG) so mock products have an image URL like real ones
function emojiImage(emoji) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96">' +
    `<text x="50%" y="55%" font-size="64" text-anchor="middle" dominant-baseline="middle">${emoji}</text>` +
    '</svg>'
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

// Shape follows the Products API
export const MOCK_PRODUCTS = [
  { id: 101, name: 'Fresh milk', price: '32.00', unit: '500 ml', image: emojiImage('🥛'), stock: 20 },
  { id: 102, name: 'Brown bread', price: '45.00', unit: '400 g', image: emojiImage('🍞'), stock: 8 },
  { id: 103, name: 'Bananas', price: '50.00', unit: '6 pcs', image: emojiImage('🍌'), stock: 15 },
  { id: 104, name: 'Farm eggs', price: '84.00', unit: '12 pcs', image: emojiImage('🥚'), stock: 3 },
  { id: 105, name: 'Paneer', price: '95.00', unit: '200 g', image: emojiImage('🧀'), stock: 0 },
]

// Business rules the backend will own (imitated here)
export const MOCK_RULES = {
  deliveryFee: 15,
  freeDeliveryAbove: 199,
  handlingFee: 0,
  maxQuantityPerItem: 10,
}

// Coupons the Offers module will own (imitated here)
export const MOCK_COUPONS = {
  FRESH50: { type: 'flat', value: 50, minSubtotal: 199 },
  SAVE10: { type: 'percent', value: 10, maxDiscount: 100, minSubtotal: 0 },
}

// Delivery Management API answer
export const MOCK_DELIVERY_ETA = { eta_minutes: 10, location: 'Anantapur' }

// User Profile API answer
export const MOCK_DEFAULT_ADDRESS = {
  id: 1,
  label: 'Home',
  address_line: 'Demo Street',
  city: 'Anantapur',
}
