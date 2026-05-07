import { Link } from 'react-router-dom'
function FoodCard({ product }) {
  const { product_name, brands, nutriments, image_small_url } = product

  return (
  <Link to={`/product/${product.code}`}>
    <div className="food-card">
      
      {image_small_url ? (
        <img src={image_small_url} alt={product_name} />
      ) : (
        <p>No Image</p>
      )}

      <h3>{product_name || "Unknown Product"}</h3>

      <p>{brands || "Unknown Brand"}</p>

      <p>
        Calories: {nutriments?.['energy-kcal_100g'] || 0}
      </p>

      <p>
        Protein: {nutriments?.proteins_100g || 0}g
      </p>

      <p>
        Carbs: {nutriments?.carbohydrates_100g || 0}g
      </p>

    </div>
  </Link>
)
}

export default FoodCard