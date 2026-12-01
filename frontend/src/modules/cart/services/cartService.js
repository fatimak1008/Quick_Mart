// ------------------------------------------------------------
// Cart API (owned by the Shopping Cart module)
// Every function returns the FULL updated cart object.
// ------------------------------------------------------------
import api from '../../../services/api'
import { USE_MOCK_API } from '../config/cartConfig'
import { mockCartApi } from '../mocks/mockApi'

const realCartApi = {
  // GET /api/cart/
  getCart: () => api.get('/cart/').then((res) => res.data),

  // POST /api/cart/items/   { product_id, quantity }
  addItem: (productId, quantity = 1) =>
    api.post('/cart/items/', { product_id: productId, quantity }).then((res) => res.data),

  // PATCH /api/cart/items/<id>/   { quantity }
  updateItem: (itemId, quantity) =>
    api.patch(`/cart/items/${itemId}/`, { quantity }).then((res) => res.data),

  // DELETE /api/cart/items/<id>/
  removeItem: (itemId) => api.delete(`/cart/items/${itemId}/`).then((res) => res.data),

  // DELETE /api/cart/clear/
  clearCart: () => api.delete('/cart/clear/').then((res) => res.data),

  // POST /api/cart/coupon/   { code }   (validated with the Offers module)
  applyCoupon: (code) => api.post('/cart/coupon/', { code }).then((res) => res.data),

  // DELETE /api/cart/coupon/
  removeCoupon: () => api.delete('/cart/coupon/').then((res) => res.data),
}

const cartService = USE_MOCK_API ? mockCartApi : realCartApi

export default cartService
