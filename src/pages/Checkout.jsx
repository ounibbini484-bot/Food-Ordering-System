import React, { useState } from 'react'

const Checkout = () => {
	const [name, setName] = useState('')
	const [address, setAddress] = useState('')
	const [submitted, setSubmitted] = useState(false)

	const handleSubmit = (e) => {
		e.preventDefault()
		setSubmitted(true)
	}

	return (
		<div className="checkout-container">
			<h1>Checkout</h1>
			{!submitted ? (
				<form onSubmit={handleSubmit}>
					<div>
						<label>Name:</label>
						<input value={name} onChange={e => setName(e.target.value)} required />
					</div>
					<div>
						<label>Address:</label>
						<input value={address} onChange={e => setAddress(e.target.value)} required />
					</div>
					<button type="submit">Place Order</button>
				</form>
			) : (
				<div>
					<h2>Thank you for your order, {name}!</h2>
					<p>Delivery to: {address}</p>
				</div>
			)}
		</div>
	)
}

export default Checkout
