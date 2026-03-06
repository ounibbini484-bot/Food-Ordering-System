import React from 'react'
import CartItem from '../components/CartItem'

const Cart = () => {
	// Example cart items
	const cartItems = [
		{ id: 1, name: 'Burger', price: 60 },
		{ id: 2, name: 'Pizza', price: 65 }
	]
	const total = cartItems.reduce((sum, item) => sum + item.price, 0)
	return (
		<div className="cart-container">
			<h1>Your Cart</h1>
			<div>
				{cartItems.map(item => (
					<CartItem key={item.id} name={item.name} price={item.price} />
				))}
			</div>
			<h2>Total: {total} AED</h2>
			<button>Checkout</button>
		</div>
	)
}

export default Cart
