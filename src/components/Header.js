// src/components/Header.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaHeart, FaShoppingCart,} from 'react-icons/fa';
import { BsMoonStarsFill } from "react-icons/bs";
import './Header.css';

const Header = ({ cartItemCount }) => {
  return (
    <header className="header-container">
      

      <nav className="main-navbar"><div className="utility-bar">
        <span>Customer Service: +254112879207</span>
      </div> 
        <div className="logo"><Link to="/">Velourany<BsMoonStarsFill/></Link></div>
        
        <div className="user-icons container">
          <div className="search-bar">
          <input type="text" placeholder="Search..." />
        </div>
             <Link to="/profile"><FaUser /></Link>
          <Link to="/favorites"><FaHeart /></Link>
          <Link to="/cart" className="cart-wrapper"><FaShoppingCart /><span className="cart-count">{cartItemCount}</span></Link>
        </div>
      </nav>

      <nav className="categories-navbar">
  <ul>
    <li><Link to="/">Home</Link></li>
    <li><Link to="/products">Products</Link></li>
    <li><Link to="/about">About</Link></li>
    <li><Link to="/contact">Contact</Link></li>
  </ul>
</nav>
    </header>
  );
};

export default Header;