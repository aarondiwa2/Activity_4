import { useState, useEffect } from 'react'
import ProductDetails from './ProductDetails'
import BillingDetails from './BillingDetails'
import './PriceChecker.css'

function PriceChecker() {
  const [productData, setProductData] = useState(null)
  const [showBilling, setShowBilling] = useState(false)

  useEffect(() => {
    document.title = 'Price Checker'
  }, [])

  const handleCalculate = (data) => {
    setProductData(data)
    setShowBilling(true)
  }
  const handleReset = () => {
    setProductData(null)
    setShowBilling(false)
  }


  
  return (
    <div className="page-container">
      <h1>Price Checker</h1>
      
      <div className="price-checker-content">
        <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
        {showBilling && <BillingDetails productData={productData} />}
      </div>
    </div>
  )
}

export default PriceChecker
