import axios from "axios"
import { useEffect, useState } from "react"

const useFetchDetails = (endpoint) => {
  const [data, setData] = useState()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!endpoint) return

    let isCancelled = false
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await axios.get(endpoint)
        if (!isCancelled) {
          setData(response.data)
        }
      } catch (error) {
        if (!isCancelled) {
          console.log('Fetch error:', error)
        }
      } finally {
        if (!isCancelled) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      isCancelled = true
    }
  }, [endpoint])

  return { data, loading }
}

export default useFetchDetails
