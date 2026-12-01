// ------------------------------------------------------------
// Default delivery address - API owned by the User Profile module.
// Response: { "id": 1, "label": "Home", "address_line": "Demo Street", "city": "Anantapur" }
// Returns null when the user has no saved address (API answers 404).
// ------------------------------------------------------------
import api from '../../../services/api'
import { USE_MOCK_API } from '../config/cartConfig'
import { mockAddressApi } from '../mocks/mockApi'

const realAddressApi = {
  // GET /api/profile/addresses/default/
  getDefaultAddress: () =>
    api
      .get('/profile/addresses/default/')
      .then((res) => res.data)
      .catch((error) => {
        if (error.response?.status === 404 && error.response?.data?.detail) return null
        throw error
      }),
}

const addressService = USE_MOCK_API ? mockAddressApi : realAddressApi

export default addressService
