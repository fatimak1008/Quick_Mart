// ------------------------------------------------------------
// MOCK (fake) cart API - used ONLY while the Django cart API is not ready.
// It saves the cart in the browser's localStorage and returns data in
// EXACTLY the same shape the real backend will return.
// Turn it off with VITE_USE_MOCK_CART=false in frontend/.env
// ------------------------------------------------------------
import { calculateCartTotals, getMaxQuantity, roundMoney } from './cartUtils'

const STORAGE_KEY = 'quickmart_mock_cart'
const FAKE_DELAY_MS = 300 // pretend the network takes 0.3 seconds

// Sample products (the real ones will come from the Products module)
export const SAMPLE_PRODUCTS = [
  { id: 101, name: 'Fresh milk', price: '32.00', unit: '500 ml', image: null, emoji: '🥛', stock: 20 },
  { id: 102, name: 'Brown bread', price: '45.00', unit: '400 g', image: null, emoji: '🍞', stock: 8 },
  { id: 103, name: 'Bananas', price: '50.00', unit: '6 pcs', image: null, emoji: '🍌', stock: 15 },
  { id: 104, name: 'Farm eggs', price: '84.00', unit: '12 pcs', image: null, emoji: '🥚', stock: 3 },
  { id: 105, name: 'Paneer', price: '95.00', unit: '200 g', image: null, emoji: '🧀', stock: 0 },
]

function wait() {
  return new Promise((resolve) => setTimeout(resolve, FAKE_DELAY_MS))
}

function readItems() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

function saveItems(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

// Builds the full cart object: items (each with item_total) + all totals
function buildCart(items) {
  const itemsWithTotals = items.map((item) => ({
    ...item,
    item_total: roundMoney(Number(item.product.price) * item.quantity),
  }))
  return { items: itemsWithTotals, ...calculateCartTotals(items) }
}

// Creates an error that looks like an axios error coming from Django (status 400)
function badRequest(message) {
  const error = new Error(message)
  error.response = { status: 400, data: { detail: message } }
  return error
}

export async function getCart() {
  await wait()
  return buildCart(readItems())
}

export async function addItem(productId, quantity = 1) {
  await wait()
  const product = SAMPLE_PRODUCTS.find((p) => p.id === productId)
  if (!product) throw badRequest('Product not found.')

  const items = readItems()
  const existing = items.find((item) => item.product.id === productId)
  const newQuantity = (existing ? existing.quantity : 0) + quantity
  const maxQuantity = getMaxQuantity(product)

  if (maxQuantity === 0) throw badRequest(`${product.name} is out of stock.`)
  if (newQuantity > maxQuantity) throw badRequest(`Only ${maxQuantity} of ${product.name} allowed.`)

  if (existing) {
    existing.quantity = newQuantity
  } else {
    items.push({ id: Date.now(), product, quantity })
  }
  saveItems(items)
  return buildCart(items)
}

export async function updateItem(itemId, quantity) {
  await wait()
  const items = readItems()
  const item = items.find((i) => i.id === itemId)
  if (!item) throw badRequest('Item is not in your cart.')

  const maxQuantity = getMaxQuantity(item.product)
  if (quantity < 1) throw badRequest('Quantity must be at least 1.')
  if (quantity > maxQuantity) throw badRequest(`Only ${maxQuantity} of ${item.product.name} allowed.`)

  item.quantity = quantity
  saveItems(items)
  return buildCart(items)
}

export async function removeItem(itemId) {
  await wait()
  const items = readItems().filter((item) => item.id !== itemId)
  saveItems(items)
  return buildCart(items)
}

export async function clearCart() {
  await wait()
  saveItems([])
  return buildCart([])
}
