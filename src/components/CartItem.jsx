import React from 'react'

const CartItem = ({ name, price }) => {
  return (
    <div className="cart-item">
      <span>{name}</span>
      <span>{price} AED</span>
      <button>Remove</button>
    </div>
  )
}

export default CartItem