import React from 'react';
import { Link } from 'react-router-dom';
import './Categories.css';
// import divider from '../assets/divider.svg'; 

const Categories = () => {
  const categories = [
   { name: 'Hair Cream', icon: '/assets/Natural-Lip-Scrub.webp', link: '/products/hair-cream' },
    { name: 'Makeup Brushes', icon: '/assets/makeup-2679312_1280.webp', link: '/products/makeup-brushes' },
    { name: 'Perfumes', icon: '/assets/perfume.webp', link: '/products/perfumes' },
    { name: 'Skincare Cream', icon: '/assets/skin-care.webp', link: '/products/skincare-cream' },
    { name: 'Makeup Lipstick', icon: '/assets/Natural-Lip-Scrub.webp', link: '/products/makeup-lipstick' },
    { name: 'Face Cream', icon: '/assets/Organic-Body-Lotion.webp', link: '/products/face-cream' },

  ];

  return (
    <section className="categories-section">
      <div className="section-header">
        <h2>Shop By Categories</h2>
      </div>
      <div className="category-grid">
        {categories.map((category, index) => (
          <div className="category-item" key={index}>
            <Link to={category.link}>
              <div className="category-circle">
                <img 
                  src={category.icon} 
                  alt={category.name} 
                  loading="lazy"
                />
              </div>
              <span>{category.name}</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;