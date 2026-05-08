import { useLocation, useNavigate } from "react-router-dom"

function DetailPage({ saved, dispatch }) {
  const location = useLocation()
  const navigate = useNavigate()

  const product = location.state?.product
  const isSaved = saved.some(
  (item) => item.id === product?.id
)

const handleSaveToggle = () => {
  if (isSaved) {
    dispatch({
      type: "REMOVE",
      payload: product.id
    })
  } else {
    dispatch({
      type: "ADD",
      payload: product
    })
  }
}

  if (!product) {
    return (
      <div>
        <h2>Product not found</h2>

        <button onClick={() => navigate("/")}>
          Back to Search
        </button>
      </div>
    )
  }

  return (
    <div>
      <button onClick={() => navigate(-1)}>
        Back
      </button>

      <h2>{product.product_name}</h2>
      <button onClick={handleSaveToggle}>
  {isSaved ? "Remove from Saved" : "Save Item"}
</button>

      {product.image_url && (
        <img
          src={product.image_url}
          alt={product.product_name}
          width="200"
        />
      )}

      <p>
        <strong>Brand:</strong> {product.brands}
      </p>

      <p>
        <strong>Calories:</strong>{" "}
        {product.nutriments?.["energy-kcal_100g"] || "N/A"}
      </p>

      <p>
        <strong>Protein:</strong>{" "}
        {product.nutriments?.proteins_100g || "N/A"} g
      </p>

      <p>
        <strong>Fat:</strong>{" "}
        {product.nutriments?.fat_100g || "N/A"} g
      </p>
    </div>
  )
}

export default DetailPage