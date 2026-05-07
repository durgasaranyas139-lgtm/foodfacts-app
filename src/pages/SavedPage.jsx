function SavedPage({ savedItems }) {

  return (
    <div>

      <h2>Saved Items</h2>

      {savedItems.length === 0 ? (

        <p>No saved items yet.</p>

      ) : (

        <div>

          {savedItems.map((item) => (

            <div key={item.code} className="food-card">

              <h3>{item.product_name}</h3>

              <p>{item.brands}</p>

            </div>

          ))}

        </div>

      )}

    </div>
  )
}

export default SavedPage