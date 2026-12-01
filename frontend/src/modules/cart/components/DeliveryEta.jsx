import deliveryService from '../services/deliveryService'
import useApiData from '../utils/useApiData'
import { PinIcon } from './CartIcons'

// "Delivery in 10 minutes  📍 Anantapur" - loaded from the Delivery API.
// Reusable in the website header:  import { DeliveryEta } from '../cart'
function DeliveryEta() {
  const { data, loading, error } = useApiData(deliveryService.getEta)

  if (loading) {
    return <div className="cart-eta cart-eta--loading" aria-hidden="true" />
  }
  if (error || !data) {
    return null // the cart still works without the estimate
  }

  return (
    <div className="cart-eta">
      <span className="cart-eta__time">Delivery in {data.eta_minutes} minutes</span>
      {data.location && (
        <span className="cart-eta__location">
          <PinIcon />
          {data.location}
        </span>
      )}
    </div>
  )
}

export default DeliveryEta
