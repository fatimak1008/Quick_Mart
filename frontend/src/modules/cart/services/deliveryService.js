// ------------------------------------------------------------
// Delivery estimate - API owned by the Delivery Management module.
// Response: { "eta_minutes": 10, "location": "Anantapur" }
// ------------------------------------------------------------
import api from '../../../services/api'
import { USE_MOCK_API } from '../config/cartConfig'
import { mockDeliveryApi } from '../mocks/mockApi'

const realDeliveryApi = {
  // GET /api/delivery/eta/
  getEta: () => api.get('/delivery/eta/').then((res) => res.data),
}

const deliveryService = USE_MOCK_API ? mockDeliveryApi : realDeliveryApi

export default deliveryService
