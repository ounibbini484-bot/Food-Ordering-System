import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext.jsx'

const Navbar = () => {
  const { cartItems } = useContext(CartContext)
  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0)

  return (
    <nav className="navbar">
      <h2 className="logo">
        <Link to="/">🍽️ FoodOrder</Link>
      </h2>
      <div className="nav-links">
        <Link to="/">Menu</Link>
        <Link to="/cart" className="cart-link">
          Cart {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
        </Link>
      </div>
    </nav>
  )
}

export default Navbar