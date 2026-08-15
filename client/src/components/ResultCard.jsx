function ResultCard({ data }) {
  return (
    <div className="result-card">
      <h3>{data.pincode}</h3>
      <p><strong>Area:</strong> {data.area_name}</p>
      <p><strong>District:</strong> {data.district}</p>
      <p><strong>State:</strong> {data.state}</p>
      <p><strong>Delivery Status:</strong> {data.delivery_status}</p>
    </div>
  )
}

export default ResultCard
