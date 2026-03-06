import React from 'react'

const FoodCard = ({foodName, foodPrice, foodLink}) => {
  return (
    <div className='card'>
        <img src={foodLink} alt={foodName} />
        <h3>{foodName}</h3>
        <h3>{foodPrice}</h3>
        <button>Add to Cart</button>
        
    </div>
  )
}

export default FoodCard