import { Route, Routes } from 'react-router-dom'
import { CART_ROUTES, CartPage, MockProductsPage, USE_MOCK_API } from './modules/cart'

// Each module adds its own <Route> here.
// Add only your own route(s) and imports, and tell the team when you change this file.

function App() {
  return (
    <Routes>
      {/* Module routes go here */}

      {/* Shopping Cart */}
      <Route path={CART_ROUTES.cart} element={<CartPage />} />
      {USE_MOCK_API && <Route path={CART_ROUTES.mockProducts} element={<MockProductsPage />} />}
    </Routes>
  )
}

export default App
