import React from 'react';
import { Link } from 'react-router-dom';
import './ShoppingCartPage.css';

// Accept cart and setCart as props
const ShoppingCartPage = ({ cart, setCart }) => {
  // Logic to handle increasing, decreasing, and removing items
  const handleQuantityChange = (id, change) => {
    setCart(prevCart => {
      const updatedCart = prevCart.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + change } : item
      ).filter(item => item.quantity > 0); // Remove item if quantity drops to 0
      return updatedCart;
    });
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="shopping-cart-page">
      <h1 className="page-title">Shopping Cart</h1>
      
      <div className="cart-container">
        <div className="cart-items">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {/* Check if the cart is empty */}
              {cart.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-cart-message">Your cart is empty.</td>
                </tr>
              ) : (
                cart.map(item => (
                  <tr key={item.id}>
                    <td className="product-cell">
                      <img src={item.image} alt={item.name} />
                      <span>{item.name}</span>
                    </td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>
                      <div className="quantity-control">
                        <button onClick={() => handleQuantityChange(item.id, -1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
                      </div>
                    </td>
                    <td>${(item.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button className="remove-btn" onClick={() => handleQuantityChange(item.id, -item.quantity)}>x</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="cart-summary">
          <h2>Cart Totals</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free Shipping</span>
          </div>
          <div className="summary-row total-row">
            <span>Total</span>
            <span>ksh{subtotal.toFixed(2)}</span>
          </div>
          <Link to="/checkout">
            <button className="proceed-btn" disabled={cart.length === 0}>Proceed to Checkout</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCartPage;