import { useState } from "react"

function useFoodSearch() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const searchFood = async (query) => {
    setLoading(true)
    setError("")

    try {
      const response = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${query}&json=1&page_size=10`
      )

      if (!response.ok) {
        throw new Error("Server error")
      }

      const data = await response.json()

      const filtered = data.products.filter(
        (p) =>
          p.product_name &&
          p.product_name.trim() !== ""
      )

      setResults(filtered)
    } catch (err) {
      setError("Failed to fetch food data")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return {
    results,
    loading,
    error,
    searchFood
  }
}

export default useFoodSearch