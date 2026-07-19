/* ============================================
   PublicHeader.jsx - Header for Customer Website
   ============================================ */

import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FaShoppingCart, FaUserCircle } from 'react-icons/fa';
import '../styles/Header.css'; // Reusing header styles

function PublicHeader() {
  const { cartItems } = useContext(CartContext);

  // Calculate total items in cart (by quantity)
  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo and Brand */}
        <Link to="/" className="header-logo" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img
            src="https://imgs.search.brave.com/hoUoFtQ7qe28QOJ1R8Xt0ynzPaen3y12yjSAQ650XTM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDQv/ODEyLzA3MC9zbWFs/bC92aW50YWdlLWJh/a2VyeS1zaG9wLWxv/Z28tb24tdHJhbnNw/YXJlbnQtYmFja2dy/b3VuZC1wbmcucG5n"
            alt="Bakery Logo"
            style={{ height: '45px', borderRadius: '50%', objectFit: 'cover' }}
          />
          Bakery Shop
        </Link>

        {/* Navigation Links */}
        <nav className="header-nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/products" className="nav-link">Products</Link>
          <a href="/#about" className="nav-link">About Us</a>

          <div className="nav-actions" style={{ display: 'flex', alignItems: 'center' }}>
            <Link to="/cart" className="nav-link" style={{ cursor: 'pointer', position: 'relative', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <FaShoppingCart size={20} />
              <span>Cart</span>
              {totalCartItems > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '-12px',
                  backgroundColor: '#e74c3c',
                  color: 'white',
                  borderRadius: '50%',
                  padding: '2px 6px',
                  fontSize: '0.75rem',
                  fontWeight: 'bold'
                }}>
                  {totalCartItems}
                </span>
              )}
            </Link>
            <Link to="/login" className="btn btn-primary" style={{ marginLeft: '20px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <FaUserCircle size={18} /> Login
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default PublicHeader;
