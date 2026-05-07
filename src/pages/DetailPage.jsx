import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

function DetailPage() {
  const { barcode } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        )

        if (response.data.status === 1) {
          setProduct(response.data.product)
        } else {
          setProduct(null)
          setError('Product not found.')
        }
      } catch (err) {
        console.error(err)
        setError('Failed to fetch product details.')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [barcode])

  // Save product to localStorage
  const handleSaveProduct = () => {
    if (!product) return

    const savedProducts =
      JSON.parse(localStorage.getItem('savedProducts')) || []

    // avoid duplicates
    const alreadyExists = savedProducts.some(
      (item) => item.code === product.code
    )

    if (!alreadyExists) {
      savedProducts.push({
        code: product.code,
        name: product.product_name,
        brand: product.brands,
        image: product.image_url,
      })

      localStorage.setItem(
        'savedProducts',
        JSON.stringify(savedProducts)
      )
    }

    setSaved(true)
  }

  if (loading) return <p>Loading product details...</p>

  if (error) return <p>{error}</p>

  if (!product) return <p>Product not found.</p>

  const nutriments = product.nutriments || {}

  return (
    <div
      className="detail-page"
      style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: '20px',
          padding: '10px 16px',
          cursor: 'pointer',
        }}
      >
        ← Back
      </button>

      {/* Product Header */}
      <div
        className="detail-header"
        style={{
          display: 'flex',
          gap: '20px',
          alignItems: 'center',
          marginBottom: '30px',
        }}
      >
        <img
          src={
            product.image_url ||
            'https://via.placeholder.com/200x200?text=No+Image'
          }
          alt={product.product_name}
          style={{
            width: '200px',
            borderRadius: '10px',
            objectFit: 'cover',
          }}
        />

        <div>
          <h1>{product.product_name || 'Unknown Product'}</h1>

          <p>
            <strong>Brand:</strong> {product.brands || 'N/A'}
          </p>

          <p>
            <strong>Categories:</strong>{' '}
            {product.categories || 'N/A'}
          </p>

          <p>
            <strong>Barcode:</strong> {product.code}
          </p>
        </div>
      </div>

      {/* Nutrition Table */}
      <div className="nutrition-table">
        <h3>Nutrition per 100g</h3>

        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: '10px',
          }}
        >
          <thead>
            <tr>
              <th
                style={{
                  border: '1px solid #ddd',
                  padding: '10px',
                  textAlign: 'left',
                }}
              >
                Nutrient
              </th>
              <th
                style={{
                  border: '1px solid #ddd',
                  padding: '10px',
                  textAlign: 'left',
                }}
              >
                Value
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                Energy
              </td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                {nutriments['energy-kcal_100g'] || 'N/A'} kcal
              </td>
            </tr>

            <tr>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                Fat
              </td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                {nutriments.fat_100g || 'N/A'} g
              </td>
            </tr>

            <tr>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                Saturated Fat
              </td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                {nutriments['saturated-fat_100g'] || 'N/A'} g
              </td>
            </tr>

            <tr>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                Carbohydrates
              </td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                {nutriments.carbohydrates_100g || 'N/A'} g
              </td>
            </tr>

            <tr>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                Sugars
              </td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                {nutriments.sugars_100g || 'N/A'} g
              </td>
            </tr>

            <tr>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                Protein
              </td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                {nutriments.proteins_100g || 'N/A'} g
              </td>
            </tr>

            <tr>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                Salt
              </td>
              <td style={{ border: '1px solid #ddd', padding: '10px' }}>
                {nutriments.salt_100g || 'N/A'} g
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSaveProduct}
        style={{
          marginTop: '25px',
          padding: '12px 20px',
          backgroundColor: saved ? '#4caf50' : '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '16px',
        }}
      >
        {saved ? 'Saved ✓' : 'Save to My List'}
      </button>
    </div>
  )
}

export default DetailPage