import { useParams } from 'react-router-dom'

function DetailPage() {

  const { barcode } = useParams()

  return (
    <div>

      <h2>Product Detail Page</h2>

      <p>Barcode: {barcode}</p>

    </div>
  )
}

export default DetailPage