import React from 'react'
import FoodCard from '../components/FoodCard'

const Home = () => {
  return (
    <div className='container'>
      <h1>Food Menu</h1>
      <div className='grid'>
        <FoodCard foodName={"Burger"} foodPrice={"60 AED"} foodLink={"https://png.pngtree.com/png-clipart/20241129/original/pngtree-delicious-meat-burger-image-png-image_17410912.png"}/>
    <FoodCard foodName={"Pizza"} foodPrice={"65 AED"}/>

      </div>
    </div>
  )
}

export default Home