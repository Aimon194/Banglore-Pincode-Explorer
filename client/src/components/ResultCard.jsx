import { useState } from 'react'

function ResultCard({ data }) {
  const [copied, setCopied] = useState(false)

  function handleCopyClick() {
    navigator.clipboard.writeText(data.pincode)
    setCopied(true)
    // reset the label back after a couple seconds
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="result-card">
      <div className="result-card-top">
        <h3>{data.pincode}</h3>
        <button className="copy-btn" onClick={handleCopyClick}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <p><strong>Area:</strong> {data.area_name}</p>
      <p><strong>District:</strong> {data.district}</p>
      <p><strong>State:</strong> {data.state}</p>
      <p><strong>Delivery Status:</strong> {data.delivery_status}</p>
    </div>
  )
}

export default ResultCard
