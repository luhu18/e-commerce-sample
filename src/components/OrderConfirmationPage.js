import React from 'react';
import './OrderConfirmationPage.css';
import { FaCheckCircle } from 'react-icons/fa';

const OrderConfirmationPage = () => {
  return (
    <div className="order-confirmation-page">
      <FaCheckCircle className="success-icon" />
      <h1>Thank You for Your Order!</h1>
      <p>Your order has been placed successfully.</p>
      <p>An email confirmation has been sent to your inbox.</p>
    </div>
  );
};

export default OrderConfirmationPage;