// import { useState } from 'react'
// import SearchBar from '../components/SearchBar'
// import FoodList from '../components/FoodList'

// function HomePage() {
//   const [results, setResults] = useState([])
//   const [loading, setLoading] = useState(false)

//   const handleSearch = async (query) => {
//     setLoading(true)

//     try {
//       const url = `/api/cgi/search.pl?search_terms=${encodeURIComponent(query)}&json=1&page_size=10`

//       const response = await fetch(url)

//       if (!response.ok) {
//         throw new Error("Server error")
//       }

//       const text = await response.text()
//       const data = JSON.parse(text)

//       const filtered = data.products.filter(
//         (p) => p.product_name && p.product_name.trim() !== ""
//       )

//       setResults(filtered)

//     } catch (error) {
//       console.error("Error:", error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="page">
//       <h2>Search Nutrition Info</h2>

//       <SearchBar onSearch={handleSearch} />

//       {loading && <p>Loading...</p>}

//       {!loading && results.length === 0 && (
//         <p>Search for a food above</p>
//       )}

//       <FoodList products={results} />
//     </div>
//   )
// }

// export default HomePage
import useFoodSearch from '../hooks/useFoodSearch'

function HomePage() {
  const { results, loading, error, searchFood } = useFoodSearch()

  return (
    <div className="page">
      <h2>Search Nutrition Info</h2>
      <SearchBar onSearch={searchFood} />
      {/* render loading, error, and results */}
    </div>
  )
}