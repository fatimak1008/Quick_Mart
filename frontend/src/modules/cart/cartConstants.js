// ------------------------------------------------------------
// Cart rules - ALL numbers in one place.
// The backend (Django) must use the SAME values in its calculations.
// ------------------------------------------------------------

// Delivery fee charged when the item subtotal is below FREE_DELIVERY_ABOVE
export const DELIVERY_FEE = 15

// Orders with item subtotal >= this amount get free delivery
export const FREE_DELIVERY_ABOVE = 199

// Extra handling / packing fee (0 for now, as in the Figma design)
export const HANDLING_FEE = 0

// A customer can buy at most this many units of one product
export const MAX_QTY_PER_ITEM = 10
