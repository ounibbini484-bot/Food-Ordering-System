import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'
import { CartContext } from '../context/CartContext'

const Cart = () => {
  const { cartItems, totalAmount } = useContext(CartContext)

  return (
    <div className="cart-container container">
      <h1 className="page-title">Your Cart</h1>
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/" className="btn">Browse Menu</Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <div className="cart-summary">
            <h2>Total: {totalAmount} AED</h2>
            <Link to="/checkout" className="btn checkout-btn">Proceed to Checkout</Link>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart
