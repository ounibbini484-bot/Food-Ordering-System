import React from 'react'
import { BrowserRouter, Link } from 'react-router-dom'

const Navbar = () => {
  return (
    
    <nav>
        <h2>Food Order</h2>
        <div>
            <Link to="/">Home</Link>
            <Link to="/cart">Cart</Link>
        </div>
    </nav>
    
  )
}

export default Navbar