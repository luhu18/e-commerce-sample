import React, {useState} from 'react';
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import SaleBanners from './components/SaleBanners';
import TrendingProducts from './components/TrendingProducts';
import Magazine from './components/Magazine';
import Footer from './components/Footer';
import Testimonials from './components/Testimonials';
import ProductDetailPage from './components/ProductDetailPage'; 
import ShoppingCartPage from './components/ShoppingCartPage';
import CheckoutPage from './components/CheckoutPage';
import OrderConfirmationPage from './components/OrderConfirmationPage';
import AboutPage from './pages/About';
import Products from './pages/Products';
import './App.css';
import ContactPage from './pages/Contact';

const App = () => {

   const [cart, setCart] = useState([]);

  // Function to add an item to the cart
  const addItemToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        );
      } else {
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });
  };

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="app-container">
      <Header cartItemCount={cartItemCount} />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Categories />
            <SaleBanners />
            <TrendingProducts />
            <Magazine />
            <Testimonials />
          </>
        } />
        
         <Route path="/product/:id" element={<ProductDetailPage addItemToCart={addItemToCart} />} />
        <Route path="/cart" element={<ShoppingCartPage cart={cart} setCart={setCart}/>} /> 
        <Route path="/checkout" element={<CheckoutPage cart={cart} />} />
        <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/products" element={<Products />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;