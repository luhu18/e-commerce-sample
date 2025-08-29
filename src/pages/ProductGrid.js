import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import './ProductListingPage.css';

const ProductGrid = () => {
  const products = [
    { name: 'Beauty Skincare Set', price: '$113.00', link: '/product/1' },
    { name: 'Radiant Face Boost', price: '$124.00', link: '/product/2' },
    { name: 'Fresh Glow Powder', price: '$98.00', link: '/product/3' },
    { name: 'Makeup Sponges Kit', price: '$12.00', link: '/product/4' },
    { name: 'Vibrant Mascara', price: '$55.00', link: '/product/5' },
    { name: 'Moisturizing Face', price: '$123.00', link: '/product/6' },
    { name: 'Golden Face Oil', price: '$123.00', link: '/product/7' },
    { name: 'Pink Guasha', price: '$123.00', link: '/product/8' },
    { name: 'Another Item', price: '$99.00', link: '/product/9' },
    { name: 'Placeholder Item', price: '$45.00', link: '/product/10' },
    { name: 'Cosmetic', price: '$78.00', link: '/product/11' },
    { name: 'Skincare', price: '$22.00', link: '/product/12' },
  ];

  return (
    <div className="product-grid-container">
      <div className="product-grid-header">
        <p>Showing all 12 products</p>
        <div className="sort-by">
          <span>Sort By:</span>
          <select>
            <option>Featured</option>
            <option>Price, low to high</option>
            <option>Price, high to low</option>
          </select>
        </div>
      </div>
      <div className="product-grid">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <Link to={product.link}>
              <div className="product-image-container">
                <img src="/assets/costume.png" alt={product.name} loading="lazy" />
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
                <p className="product-price">{product.price}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;