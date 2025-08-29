import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CheckoutPage.css';

const CheckoutPage = ({ cart }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Order placed successfully!');
    navigate('/order-confirmation');
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 5.00 : 0;
  const total = subtotal + shipping;

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      <div className="checkout-container">
        <div className="shipping-info">
          <h2>Shipping Information</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
            <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
            <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} required />
            <input type="text" name="zip" placeholder="Zip Code" value={formData.zip} onChange={handleChange} required />
            
            <div className="order-summary-mobile">
              <h3>Order Summary</h3>
              {cart.map(item => (
                <p key={item.id}>{item.name} (x{item.quantity}) - ${item.price.toFixed(2)}</p>
              ))}
              <p>Subtotal: ${subtotal.toFixed(2)}</p>
              <p>Shipping: ${shipping.toFixed(2)}</p>
              <h3>Total: ${total.toFixed(2)}</h3>
            </div>
            
            <button type="submit" className="place-order-btn">Place Order</button>
          </form>
        </div>
        <div className="order-summary">
          <h2>Order Summary</h2>
          {cart.map(item => (
            <div key={item.id} className="summary-item">
              <img src={item.image} alt={item.name} />
              <div className="summary-item-details">
                <p>{item.name}</p>
                <p>Qty: {item.quantity}</p>
                <p>${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          ))}
          <div className="summary-totals">
            <p>Subtotal: <span>${subtotal.toFixed(2)}</span></p>
            <p>Shipping: <span>${shipping.toFixed(2)}</span></p>
            <p className="total-amount">Total: <span>${total.toFixed(2)}</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;