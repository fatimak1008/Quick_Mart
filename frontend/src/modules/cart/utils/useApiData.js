import { useEffect, useState } from 'react'

// Loads data once from an API function and tracks loading / error.
//   const { data, loading, error } = useApiData(deliveryService.getEta)
// Pass a function defined OUTSIDE the component so it does not change every render.
export default function useApiData(fetcher) {
  const [state, setState] = useState({ data: null, loading: true, error: null })

  useEffect(() => {
    let active = true // ignore the answer if the component was removed meanwhile
    fetcher()
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch((error) => active && setState({ data: null, loading: false, error }))
    return () => {
      active = false
    }
  }, [fetcher])

  return state
}
