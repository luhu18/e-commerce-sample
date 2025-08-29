import React from 'react';
import { Link } from 'react-router-dom';
import './TrendingProducts.css';
import { FaStar } from 'react-icons/fa';

const TrendingProducts = () => {
  const trendingProducts = [
    { name: 'Beauty Skincare Set', price: 'ksh 113.00', link: '/product/1', image: '/assets/skin-care.webp' },
  { name: 'Radiant Face Boost', price: 'ksh 124.00', link: '/product/2', image: '/assets/cosmetics.webp' },
  { name: 'Fresh Glow Powder', price: 'ksh 98.00', link: '/product/3', image: '/assets/glowpowder.webp' },
  { name: 'Makeup Sponges Kit', price: 'ksh 12.00', link: '/product/4', image: '/assets/makeup-2679312_1280.webp' },
  { name: 'Vibrant Mascara', price: 'ksh55 00', link: '/product/5', image: '/assets/makeups-look.webp' },
  { name: 'Moisturizing Face', price: 'ksh 123.00', link: '/product/6', image: '/assets/moisture.webp' },
  { name: 'Golden Face Oil', price: 'ksh 123.00', link: '/product/7', image: '/assets/Organic-Body-Lotion.webp' },
  { name: 'Pink Guasha', price: 'ksh 123.00', link: '/product/8', image: '/assets/pink guasha.webp' },

  ];

  return (
    <section className="trending-section">
      <h2 className="section-title">Trending Products</h2>
      <div className="product-tabs">
        <span>New Arrivals</span>
        <span>Bestseller</span>
        <span>Special</span>
      </div>
      <div className="product-grid">
        {trendingProducts.map((product, index) => (
          <div className="product-card" key={index}>
            <Link to={product.link}>
              <div className="product-image-container">
                <img src={product.image} alt={product.name} loading="lazy" />
              </div>
              <div className="product-info">
                <h4 className="product-name">{product.name}</h4>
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
    </section>
  );
};

export default TrendingProducts;