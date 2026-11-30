import axios from 'axios'

// Shared axios instance used by every module.
// Base URL comes from frontend/.env  ->  VITE_API_BASE_URL=http://127.0.0.1:8000/api
// Usage in a module:  import api from '../../services/api'
//                     api.get('/cart/')
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

// The Authentication module owner adds the JWT token interceptor here.

export default api
