import React from 'react';
import { FaStar } from 'react-icons/fa';
import './ProductDetailPage.css';

// Accept addItemToCart as a prop
const ProductDetailPage = ({ addItemToCart }) => {
  // Static product data for demonstration
  const product = {
    id: 1, // Add an ID for unique identification
    name: 'Moisturizing Face Cream',
    price: 123.00,
    description: 'A rich, nourishing face cream that deeply hydrates and revitalizes the skin. Formulated with natural ingredients, it helps to restore a youthful glow and reduce the appearance of fine lines.',
    image: '/assets/costume.png',
  };

  return (
    <div className="product-detail-page">
      <div className="product-container">
        <div className="product-image-section">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-info-section">
          <h1 className="product-name">{product.name}</h1>
          <div className="product-rating">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <span className="rating-text"> (4.5/5)</span>
          </div>
          <p className="product-price">ksh{product.price.toFixed(2)}</p>
          <div className="product-description">
            <p>{product.description}</p>
          </div>
          <div className="product-actions">
            {/* Call the addItemToCart function on button click */}
            <button className="add-to-cart-btn" onClick={() => addItemToCart(product)}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;