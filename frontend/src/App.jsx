import { Route, Routes } from 'react-router-dom'
import CartPage from './modules/cart/pages/CartPage'
import CartTestPage from './modules/cart/pages/CartTestPage'

// Each module adds its own <Route> here.
// Add only your own route(s) and imports, and tell the team when you change this file.

function App() {
  return (
    <Routes>
      {/* Module routes go here */}

      {/* Shopping Cart (Lakshmi) */}
      <Route path="/cart" element={<CartPage />} />
      <Route path="/cart-test" element={<CartTestPage />} />
    </Routes>
  )
}

export default App
