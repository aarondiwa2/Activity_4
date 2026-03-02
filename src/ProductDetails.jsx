import { useState } from 'react'

function ProductDetails({ onCalculate, onReset }) {
  const [productName, setProductName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [unitPrice, setUnitPrice] = useState('')

  const handleCalculate = (e) => {
    e.preventDefault()
    if (productName.trim() && quantity && unitPrice) {
      onCalculate({
        productName: productName.trim(),
        quantity: parseInt(quantity),
        unitPrice: parseFloat(unitPrice),
        totalPrice: parseInt(quantity) * parseFloat(unitPrice)
      })
    } else {
      alert('Please fill in all fields')
    }
  }

  const handleReset = (e) => {
    e.preventDefault()
    setProductName('')
    setQuantity('')
    setUnitPrice('')
    onReset()
  }

  return (
    <div className="product-details">
      <h2>Product Details Form</h2>
      <form className="details-form">
        <div className="form-group">
          <label htmlFor="productName">Product Name:</label>
          <input
            type="text"
            id="productName"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="Enter product name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Quantity:</label>
          <input
            type="number"
            id="quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Enter quantity"
            min="1"
          />
        </div>

        <div className="form-group">
          <label htmlFor="unitPrice">Unit Price ($):</label>
          <input
            type="number"
            id="unitPrice"
            value={unitPrice}
            onChange={(e) => setUnitPrice(e.target.value)}
            placeholder="Enter unit price"
            min="0"
            step="0.01"
          />
        </div>

        <div className="form-buttons">
          <button type="button" onClick={handleCalculate} className="btn-calculate">
            Calculate
          </button>
          <button type="button" onClick={handleReset} className="btn-reset">
            Reset
          </button>
        </div>
      </form>
    </div>
  )
}

export default ProductDetails
