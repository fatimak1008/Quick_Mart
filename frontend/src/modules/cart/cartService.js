// ------------------------------------------------------------
// Cart service - the ONLY file that talks to the backend.
// Components never call axios directly; they use useCart(),
// and the CartProvider calls these functions.
// ------------------------------------------------------------
import api from '../../services/api'
import * as mockCartApi from './mockCartApi'

// true  -> use the fake API (localStorage)
// false -> use the real Django API
const USE_MOCK = import.meta.env.VITE_USE_MOCK_CART === 'true'

const realCartApi = {
  // GET /api/cart/  -> the full cart
  async getCart() {
    const response = await api.get('/cart/')
    return response.data
  },

  // POST /api/cart/items/   body: { product_id, quantity }
  async addItem(productId, quantity = 1) {
    const response = await api.post('/cart/items/', { product_id: productId, quantity })
    return response.data
  },

  // PATCH /api/cart/items/<itemId>/   body: { quantity }
  async updateItem(itemId, quantity) {
    const response = await api.patch(`/cart/items/${itemId}/`, { quantity })
    return response.data
  },

  // DELETE /api/cart/items/<itemId>/
  async removeItem(itemId) {
    const response = await api.delete(`/cart/items/${itemId}/`)
    return response.data
  },

  // DELETE /api/cart/clear/
  async clearCart() {
    const response = await api.delete('/cart/clear/')
    return response.data
  },
}

const cartService = USE_MOCK ? mockCartApi : realCartApi

export default cartService
