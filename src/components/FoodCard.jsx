import { useNavigate } from "react-router-dom"

function FoodCard({ product }) {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/product/${product.id}`, {
      state: { product }
    })
  }

  return (
    <div
      onClick={handleClick}
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "10px",
        cursor: "pointer"
      }}
    >
      <h3>{product.product_name}</h3>

      {product.image_small_url && (
        <img
          src={product.image_small_url}
          alt={product.product_name}
          width="100"
        />
      )}

      <p>{product.brands}</p>
    </div>
  )
}

export default FoodCard