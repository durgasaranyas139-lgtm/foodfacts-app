import SearchBar from "../components/SearchBar"
import FoodList from "../components/FoodList"
import useFoodSearch from "../hooks/useFoodSearch"

function HomePage() {
  const {
    results,
    loading,
    error,
    searchFood
  } = useFoodSearch()

  return (
    <div>
      <h2>Search Nutrition Info</h2>

      <SearchBar onSearch={searchFood} />

      {loading && <p>Loading...</p>}

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      {!loading &&
        results.length === 0 &&
        !error && (
          <p>Search for a food above</p>
        )}

      <FoodList products={results} />
    </div>
  )
}

export default HomePage