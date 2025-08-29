import React from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import '../components/ProductListingPage.css'; // Use the same CSS file for styling

const FilterSidebar = () => {
  return (
    <div className="filter-sidebar">
      <h3>Filter By</h3>
      
      <div className="filter-group">
        <h4>Availability</h4>
        <ul>
          <li><input type="checkbox" id="in-stock" /> <label htmlFor="in-stock">In stock (21)</label></li>
          <li><input type="checkbox" id="out-of-stock" /> <label htmlFor="out-of-stock">Out of stock (1)</label></li>
        </ul>
      </div>

      <div className="filter-group">
        <h4>Price</h4>
        <div className="price-range">
          <span>From</span>
          <input type="number" placeholder="0" />
          <span>To</span>
          <input type="number" placeholder="500" />
        </div>
      </div>

      <div className="filter-group">
        <h4>Product Type</h4>
        <ul>
          <li><input type="checkbox" id="accessories" /> <label htmlFor="accessories">Accessories (5)</label></li>
          <li><input type="checkbox" id="serum" /> <label htmlFor="serum">Face Serum (5)</label></li>
          <li><input type="checkbox" id="mask" /> <label htmlFor="mask">Face Mask (2)</label></li>
          <li><input type="checkbox" id="makeup" /> <label htmlFor="makeup">Makeup (8)</label></li>
          <li><input type="checkbox" id="skincare" /> <label htmlFor="skincare">Skincare (6)</label></li>
        </ul>
      </div>

      <div className="filter-group">
        <h4>Color</h4>
        <div className="color-options">
          <span className="color-box red"></span>
          <span className="color-box blue"></span>
          <span className="color-box yellow"></span>
          <span className="color-box green"></span>
          <span className="color-box black"></span>
          <span className="color-box white"></span>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;