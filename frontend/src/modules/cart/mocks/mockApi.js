// ------------------------------------------------------------
// DEVELOPMENT-ONLY mock backend (VITE_USE_MOCK_CART=true).
// Saves the cart in localStorage and returns EXACTLY the JSON shape the
// real Django APIs must return (see INTEGRATION.md).
// ------------------------------------------------------------
import {
  MOCK_COUPONS,
  MOCK_DEFAULT_ADDRESS,
  MOCK_DELIVERY_ETA,
  MOCK_PRODUCTS,
  MOCK_RULES,
} from './mockData'

const STORAGE_KEY = 'quickmart_mock_cart_v2'
const FAKE_DELAY_MS = 300

const wait = () => new Promise((resolve) => setTimeout(resolve, FAKE_DELAY_MS))
const roundMoney = (value) => Math.round(value * 100) / 100

function badRequest(message, status = 400) {
  const error = new Error(message)
  error.response = { status, data: { detail: message } }
  return error
}

function readState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { items: [], coupon_code: null }
  } catch {
    return { items: [], coupon_code: null }
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

function maxQuantityFor(product) {
  return Math.min(product.stock, MOCK_RULES.maxQuantityPerItem)
}

function couponDiscount(code, subtotal) {
  const coupon = MOCK_COUPONS[code]
  if (!coupon || subtotal < coupon.minSubtotal) return 0
  if (coupon.type === 'flat') return Math.min(coupon.value, subtotal)
  return Math.min(roundMoney((subtotal * coupon.value) / 100), coupon.maxDiscount)
}

// Builds the cart JSON exactly like the backend will
function buildCart(state) {
  const items = state.items.map((item) => ({
    ...item,
    max_quantity: maxQuantityFor(item.product),
    item_total: roundMoney(Number(item.product.price) * item.quantity),
  }))
  const subtotal = roundMoney(items.reduce((sum, item) => sum + item.item_total, 0))
  const isEmpty = items.length === 0

  // A coupon that no longer meets its minimum is removed automatically
  if (state.coupon_code && couponDiscount(state.coupon_code, subtotal) === 0) {
    state.coupon_code = null
    saveState(state)
  }
  const discount = state.coupon_code ? couponDiscount(state.coupon_code, subtotal) : 0
  const deliveryFee = isEmpty || subtotal >= MOCK_RULES.freeDeliveryAbove ? 0 : MOCK_RULES.deliveryFee
  const handlingFee = isEmpty ? 0 : MOCK_RULES.handlingFee

  return {
    items,
    total_products: items.length,
    total_items: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal,
    delivery_fee: deliveryFee,
    handling_fee: handlingFee,
    free_delivery_above: MOCK_RULES.freeDeliveryAbove,
    coupon_code: state.coupon_code,
    discount,
    total: roundMoney(Math.max(subtotal + deliveryFee + handlingFee - discount, 0)),
  }
}

export const mockCartApi = {
  async getCart() {
    await wait()
    return buildCart(readState())
  },

  async addItem(productId, quantity = 1) {
    await wait()
    const product = MOCK_PRODUCTS.find((p) => p.id === productId)
    if (!product) throw badRequest('Product not found.', 404)

    const state = readState()
    const existing = state.items.find((item) => item.product.id === productId)
    const newQuantity = (existing ? existing.quantity : 0) + quantity
    const maxQuantity = maxQuantityFor(product)

    if (maxQuantity === 0) throw badRequest(`${product.name} is out of stock.`)
    if (newQuantity > maxQuantity) throw badRequest(`Only ${maxQuantity} of ${product.name} allowed.`)

    if (existing) existing.quantity = newQuantity
    else state.items.push({ id: Date.now(), product, quantity })
    saveState(state)
    return buildCart(state)
  },

  async updateItem(itemId, quantity) {
    await wait()
    const state = readState()
    const item = state.items.find((i) => i.id === itemId)
    if (!item) throw badRequest('Item is not in your cart.', 404)

    const maxQuantity = maxQuantityFor(item.product)
    if (quantity < 1) throw badRequest('Quantity must be at least 1.')
    if (quantity > maxQuantity) throw badRequest(`Only ${maxQuantity} of ${item.product.name} allowed.`)

    item.quantity = quantity
    saveState(state)
    return buildCart(state)
  },

  async removeItem(itemId) {
    await wait()
    const state = readState()
    state.items = state.items.filter((item) => item.id !== itemId)
    saveState(state)
    return buildCart(state)
  },

  async clearCart() {
    await wait()
    const state = { items: [], coupon_code: null }
    saveState(state)
    return buildCart(state)
  },

  async applyCoupon(code) {
    await wait()
    const normalized = code.trim().toUpperCase()
    const coupon = MOCK_COUPONS[normalized]
    if (!coupon) throw badRequest('Invalid coupon code.')

    const state = readState()
    const subtotal = buildCart(state).subtotal
    if (subtotal < coupon.minSubtotal) {
      throw badRequest(`Add items worth ₹${coupon.minSubtotal} to use ${normalized}.`)
    }
    state.coupon_code = normalized
    saveState(state)
    return buildCart(state)
  },

  async removeCoupon() {
    await wait()
    const state = readState()
    state.coupon_code = null
    saveState(state)
    return buildCart(state)
  },
}

export const mockDeliveryApi = {
  async getEta() {
    await wait()
    return MOCK_DELIVERY_ETA
  },
}

export const mockAddressApi = {
  async getDefaultAddress() {
    await wait()
    return MOCK_DEFAULT_ADDRESS
  },
}
