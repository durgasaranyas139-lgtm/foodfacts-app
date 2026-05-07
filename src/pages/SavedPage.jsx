import { useNavigate } from 'react-router-dom'

function SavedPage({ saved, dispatch }) {
  const navigate = useNavigate()

  // Remove product from saved list
  const handleRemove = (code) => {
    dispatch({
      type: 'REMOVE_PRODUCT',
      payload: code,
    })
  }

  if (saved.length === 0) {
    return (
      <div
        className="page"
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '20px',
          textAlign: 'center',
        }}
      >
        <h2>Saved Items</h2>

        <p>
          You haven't saved anything yet. Search for a food
          and save it from the detail page.
        </p>
      </div>
    )
  }

  return (
    <div
      className="page"
      style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '20px',
      }}
    >
      <h2 style={{ marginBottom: '20px' }}>
        Saved Items ({saved.length})
      </h2>

      <div
        className="food-list"
        style={{
          display: 'grid',
          gap: '20px',
        }}
      >
        {saved.map((product) => (
          <div
            key={product.code}
            className="saved-item"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#fff',
              padding: '15px',
              borderRadius: '10px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
            }}
          >
            {/* Product Info */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
              }}
            >
              <img
                src={
                  product.image ||
                  'https://via.placeholder.com/80?text=No+Image'
                }
                alt={product.name}
                style={{
                  width: '80px',
                  height: '80px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                }}
              />

              <div>
                {/* Product Name */}
                <h3
                  style={{
                    margin: '0 0 5px 0',
                  }}
                >
                  {product.name || 'Unknown Product'}
                </h3>

                {/* Brand */}
                <p
                  style={{
                    margin: 0,
                    color: '#555',
                  }}
                >
                  Brand: {product.brand || 'N/A'}
                </p>

                {/* Barcode */}
                <small
                  style={{
                    color: '#888',
                  }}
                >
                  Barcode: {product.code}
                </small>
              </div>
            </div>

            {/* Buttons */}
            <div
              style={{
                display: 'flex',
                gap: '10px',
              }}
            >
              {/* View Details */}
              <button
                onClick={() =>
                  navigate(`/product/${product.code}`)
                }
                style={{
                  padding: '10px 14px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: '#007bff',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                View Details
              </button>

              {/* Remove */}
              <button
                onClick={() => handleRemove(product.code)}
                style={{
                  padding: '10px 14px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: '#dc3545',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SavedPage