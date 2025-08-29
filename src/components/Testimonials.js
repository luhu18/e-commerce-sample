import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="testimonial-content">
        <div className="testimonial-text">
          <p className="testimonial-quote">"It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here'."</p>
          <div className="client-info">
            <span className="client-name">Sarah Jessica</span>
            <span className="client-title">CEO/Founder</span>
          </div>
        </div>
        <div className="testimonial-image-container">
          <img src="/assets/sarah.webp" alt="Sarah Jessica" loading="lazy" />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;