function BillingDetails({ productData }) {
  return (
    <div className="billing-details">
      <h2>Billing Summary</h2>
      <div className="billing-card">
        <div className="billing-summary">
          <div className="billing-row">
            <span><strong>Product Name:</strong></span>
            <span>{productData.productName}</span>
          </div>
          <div className="billing-row">
            <span>Unit Price:</span>
            <span>${productData.unitPrice.toFixed(2)}</span>
          </div>
          <div className="billing-row">
            <span>Quantity:</span>
            <span>{productData.quantity}</span>
          </div>
          <div className="billing-row total">
            <strong>Total Price:</strong>
            <strong>${productData.totalPrice.toFixed(2)}</strong>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BillingDetails
