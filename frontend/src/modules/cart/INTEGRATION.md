# Shopping Cart – Frontend Module

**Module:** Shopping Cart · **Owner:** Lakshmi · **Stack:** React 19, React Router 7, Axios, plain CSS  
**Design:** Figma frames **03 • Cart and checkout**, **43 • Empty cart**, **44 • Remove item confirmation**, component **Cart / item row**

This folder is a **module of the main QuickMart website**, not a separate app. It plugs into
`frontend/src/modules/cart/` and uses the shared `services/api.js` (axios) and `styles/global.css` (Figma tokens).

---

## 1. Features

- Add to cart, increase/decrease quantity, remove with a confirmation pop-up
- Quantity limits come from the API (`max_quantity`, based on stock)
- Bill details from the API: subtotal, delivery fee, handling fee, discount, total, and a free-delivery hint
- Apply / remove coupon
- Delivery time ("Delivery in 10 minutes") and location loaded from the Delivery API
- Default delivery address loaded from the User Profile API, with an edit link to the address book
- Empty cart, loading, error and "please sign in" states
- Header cart button with item count (`CartBadgeLink`) and `AddToCartButton` for product cards
- Responsive (desktop / tablet / mobile); the page behind the pop-up doesn't scroll; keyboard friendly

---

## 2. Install into the QuickMart frontend

1. Copy this `cart` folder to `frontend/src/modules/cart/`.
2. **`frontend/src/main.jsx`**: wrap the app once:
   ```jsx
   import { CartProvider } from './modules/cart'

   <BrowserRouter>
     <CartProvider>
       <App />
     </CartProvider>
   </BrowserRouter>
   ```
3. **`frontend/src/App.jsx`**: add the routes inside `<Routes>` (inside the site layout, so the header and footer show):
   ```jsx
   import { CART_ROUTES, CartPage, MockProductsPage, USE_MOCK_API } from './modules/cart'

   <Route path={CART_ROUTES.cart} element={<CartPage />} />
   {USE_MOCK_API && <Route path={CART_ROUTES.mockProducts} element={<MockProductsPage />} />}
   ```
4. **`frontend/.env`** (and `.env.example`):
   ```env
   VITE_API_BASE_URL=http://127.0.0.1:8000/api
   VITE_USE_MOCK_CART=false
   ```
   `true` = in-browser mock APIs for development/demo before the backends are ready.
   Restart `npm run dev` after changing `.env`.
5. If the site header is sticky, set its height once in the layout CSS so the bill box sticks below it:
   ```css
   :root { --header-height: 72px; }
   ```

Always import from the module entry (`'./modules/cart'`). It also loads `cart.css`.

---

## 3. Public API (for other modules)

| Export | Use |
|---|---|
| `CartProvider` | wraps the app (main.jsx) |
| `useCart()` | `{ cart, itemCount, loading, busy, error, addToCart, updateQuantity, removeFromCart, clearCart, applyCoupon, removeCoupon, reloadCart, getItemByProductId }` |
| `CartPage` | the `/cart` page |
| `AddToCartButton` | `<AddToCartButton product={product} />` on product cards / details / search / wishlist |
| `CartBadgeLink` | header cart button with count |
| `DeliveryEta` | "Delivery in N minutes · location" (reusable in the header) |
| `CART_ROUTES` | page paths used by the cart |
| `USE_MOCK_API`, `MockProductsPage` | development only |

Examples:
```jsx
import { AddToCartButton, CartBadgeLink, useCart } from '../cart'

<AddToCartButton product={product} />    // product: { id, name, price, stock, ... }
<CartBadgeLink />                         // in the header
const { cart, clearCart } = useCart()     // checkout: read cart, clear after the order
```

---

## 4. API dependencies (coordinate with module owners)

| API | Owner module | Used for | Status |
|---|---|---|---|
| `GET/POST/PATCH/DELETE /api/cart/...` | **Shopping Cart** (Lakshmi) | cart data | to build |
| `POST/DELETE /api/cart/coupon/` | Shopping Cart, validated with **Offers & Coupons** (Sapalya) | discount | agree on coupon rules |
| `GET /api/delivery/eta/` | **Delivery Management** (Pranav Sai) | "Delivery in N minutes" + location | request the endpoint |
| `GET /api/profile/addresses/default/` | **User Profile** (Safiya) | delivery address | request the endpoint |
| product fields inside the cart response | **Product Management** (Fatima) + **Inventory** (Mukunda) | name, price, unit, image, stock | agree on the product JSON |
| JWT on every request (`services/api.js`) | **Authentication** (Bhanu) | logged-in user's cart | token interceptor |
| `/products`, `/checkout`, `/profile/addresses`, `/login` pages | Products, Checkout, Profile, Auth | navigation | agree on the paths in `config/cartConfig.js` |

### 4.1 Cart object (returned by every cart endpoint)
```json
{
  "items": [
    {
      "id": 1,
      "product": { "id": 101, "name": "Fresh milk", "price": "32.00", "unit": "500 ml", "image": "https://.../milk.png", "stock": 20 },
      "quantity": 2,
      "max_quantity": 10,
      "item_total": "64.00"
    }
  ],
  "total_products": 1,
  "total_items": 2,
  "subtotal": "64.00",
  "delivery_fee": "15.00",
  "handling_fee": "0.00",
  "free_delivery_above": "199.00",
  "coupon_code": null,
  "discount": "0.00",
  "total": "79.00"
}
```

| Method | URL | Body | Notes |
|---|---|---|---|
| GET | `/api/cart/` | – | |
| POST | `/api/cart/items/` | `{ "product_id": 101, "quantity": 1 }` | adds to the existing quantity |
| PATCH | `/api/cart/items/<id>/` | `{ "quantity": 3 }` | 1 ≤ quantity ≤ max_quantity |
| DELETE | `/api/cart/items/<id>/` | – | returns **200** + cart |
| DELETE | `/api/cart/clear/` | – | after the order is placed |
| POST | `/api/cart/coupon/` | `{ "code": "FRESH50" }` | 400 `{detail}` if invalid |
| DELETE | `/api/cart/coupon/` | – | |

Errors: `400 { "detail": "Only 3 of Farm eggs allowed." }` → shown to the user. `401` → "Please sign in".
All money is calculated **on the backend**; the frontend only displays it.

### 4.2 Delivery estimate – `GET /api/delivery/eta/`
```json
{ "eta_minutes": 10, "location": "Anantapur" }
```
If it fails, the cart still works and the estimate is hidden.

### 4.3 Default address – `GET /api/profile/addresses/default/`
```json
{ "id": 1, "label": "Home", "address_line": "Demo Street", "city": "Anantapur" }
```
`404 { "detail": "No address" }` → the cart shows an "Add address" button.

---

## 5. Navigation

Products → (`AddToCartButton`) → header `CartBadgeLink` → **/cart** → "Proceed to payment" → **/checkout**  
"Add items" / "Start shopping" → **/products** · address edit → **/profile/addresses** · sign in → **/login**  
Change these paths only in `config/cartConfig.js`.

---

## 6. Folder structure

```
cart/
├── index.js               public entry (import from here)
├── INTEGRATION.md         this file
├── cart.css               styles (all classes start with "cart-")
├── config/cartConfig.js   mock flag + page paths
├── context/               CartContext, CartProvider (state + actions), useCart hook
├── services/              cartService, deliveryService, addressService (axios calls)
├── components/            CartItemRow, QuantitySelector, CartSummary, CouponBox,
│                          DeliveryAddress, DeliveryEta, EmptyCart, RemoveItemModal,
│                          AddToCartButton, CartBadgeLink, CartIcons
├── pages/CartPage.jsx     /cart page
├── utils/                 format (price, plural, errors), useApiData hook
└── mocks/                 development only: mockData, mockApi, MockProductsPage (/cart-test)
```

---

## 7. Testing (mock mode: `VITE_USE_MOCK_CART=true`)

1. `/cart` → empty cart + "Delivery in 10 minutes · Anantapur"
2. `/cart-test` → Add milk, bread, bananas, eggs; milk +1; eggs to 3 (`+` disabled); Paneer "Out of stock"
3. `/cart` → "4 products · 7 items", total **₹411**, delivery FREE, address "Home · Demo Street, Anantapur"
4. Coupon `WRONG` → "Invalid coupon code." · `FRESH50` → total **₹361**
5. Remove Farm eggs → coupon removed (below ₹199), delivery **₹15**, "Add ₹40 more for FREE delivery", total **₹174**
6. Trash icon / `-` at 1 → pop-up; Escape / "Keep item" closes; the page behind doesn't scroll
7. "Proceed to payment" → `/checkout`
8. Mobile width (390 px) → no sideways scrolling; the bill moves below the items

Mock coupons: `FRESH50` (₹50 off, min ₹199), `SAVE10` (10% off, max ₹100).
