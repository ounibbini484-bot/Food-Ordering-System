import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'

const FoodCard = ({ food }) => {
  const { addToCart } = useContext(CartContext)

  return (
    <div className='card'>
      <img src={food.image} alt={food.name} />
      <h3>{food.name}</h3>
      <p className="price">{food.price} AED</p>
      <button onClick={() => addToCart(food)}>Add to Cart</button>
    </div>
  )
}

export default FoodCard