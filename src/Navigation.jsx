import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import HomePage from './HomePage'
import PriceChecker from './PriceChecker'
import ApiPractice from './ApiPractice'
import './Navigation.css'

function Navigation() {
  return (
    <BrowserRouter>
      <nav className="navbar">
              <h1 className="nav-title">Activity 4</h1>
        <div className="nav-container">
    
          
           <Link to="/" className='links'>Home</Link>
            <Link to="/price-checker" className='links'>Price Checker</Link>
            <Link to="/api-practice" className='links'>API Practice</Link>
          
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/price-checker" element={<PriceChecker />} />
        <Route path="/api-practice" element={<ApiPractice />} />
      </Routes>
    </BrowserRouter>
  )
}

export default Navigation
