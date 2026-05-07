import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function DetailPage({ savedItems, setSavedItems }) {

  const { barcode } = useParams()

  const [product, setProduct] = useState(null)

  const [loading, setLoading] = useState(true)

  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const url = `/api/api/v0/product/${barcode}.json`

        const response = await fetch(url)

        const data = await response.json()

        setProduct(data.product)

      } catch (error) {

        console.error("Error fetching product:", error)

      } finally {

        setLoading(false)

      }
    }

    fetchProduct()

  }, [barcode])
  const handleSave = () => {

  const alreadySaved = savedItems.find(
    (item) => item.code === product.code
  )

  if (!alreadySaved) {

    setSavedItems([...savedItems, product])

  }
}

  if (loading) {
    return <p>Loading product...</p>
  }

  if (!product) {
    return <p>Product not found</p>
  }

  return (
    <div className="detail-page">

      <h2>{product.product_name}</h2>

      {product.image_url && (
        <img
          src={product.image_url}
          alt={product.product_name}
          width="200"
        />
      )}

      <p><strong>Brand:</strong> {product.brands}</p>

      <p>
        <strong>Calories:</strong>{" "}
        {product.nutriments?.['energy-kcal_100g'] || 0}
      </p>

      <p>
        <strong>Protein:</strong>{" "}
        {product.nutriments?.proteins_100g || 0}g
      </p>

      <p>
        <strong>Carbs:</strong>{" "}
        {product.nutriments?.carbohydrates_100g || 0}g
      </p>

      <p>
        <strong>Fat:</strong>{" "}
        {product.nutriments?.fat_100g || 0}g
      </p>
      <button onClick={handleSave}>
  Save Item
</button>

    </div>
  )
}

export default DetailPage