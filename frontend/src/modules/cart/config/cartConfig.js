// ------------------------------------------------------------
// Cart module configuration
// ------------------------------------------------------------

// true  -> use the in-browser mock API (until the backend APIs are ready)
// false -> use the real Django APIs
// Set in frontend/.env:  VITE_USE_MOCK_CART=true | false
export const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_CART === 'true'

// Page links used by the cart. Paths owned by other modules are agreed
// with their owners - change them here only, never inside components.
export const CART_ROUTES = {
  cart: '/cart',
  products: '/products', // Product Management - product listing
  checkout: '/checkout', // Checkout
  addresses: '/profile/addresses', // User Profile - address book
  login: '/login', // Authentication
  mockProducts: '/cart-test', // development only (mock mode)
}
