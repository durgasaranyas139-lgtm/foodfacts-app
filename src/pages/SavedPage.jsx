function SavedPage({ saved, dispatch }) {
  return (
    <div>
      <h2>Saved Items</h2>

      {saved.length === 0 && (
        <p>No saved items yet</p>
      )}

      {saved.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            margin: "10px"
          }}
        >
          <h3>{product.product_name}</h3>

          <p>{product.brands}</p>

          <button
            onClick={() =>
              dispatch({
                type: "REMOVE",
                payload: product.id
              })
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  )
}

export default SavedPage