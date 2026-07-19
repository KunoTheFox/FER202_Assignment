/* ============================================
   ManagerHeader.jsx - Header for Manager Dashboard
   ============================================ */

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaPlus, FaSignOutAlt } from 'react-icons/fa';
import '../styles/Header.css';

function ManagerHeader() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // In a real app, clear tokens here. For this assignment, just redirect to home.
    navigate('/');
  };

  return (
    <header className="header" style={{ backgroundColor: '#2c3e50' }}>
      <div className="header-container">
        {/* Logo and Brand */}
        <Link to="/manager" className="header-logo" style={{ color: '#ecf0f1', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img
            src="https://imgs.search.brave.com/hoUoFtQ7qe28QOJ1R8Xt0ynzPaen3y12yjSAQ650XTM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDQv/ODEyLzA3MC9zbWFs/bC92aW50YWdlLWJh/a2VyeS1zaG9wLWxv/Z28tb24tdHJhbnNw/YXJlbnQtYmFja2dy/b3VuZC1wbmcucG5n"
            alt="Bakery Logo"
            style={{ height: '45px', borderRadius: '50%', objectFit: 'cover' }}
          />
          Bakery Shop Manager
        </Link>

        {/* Navigation Links */}
        <nav className="header-nav">
          <Link to="/manager/add" className="btn btn-primary" style={{ marginRight: '15px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <FaPlus /> Add New Product
          </Link>
          <button onClick={handleLogout} className="btn btn-danger" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <FaSignOutAlt /> Logout
          </button>
        </nav>
      </div>
    </header>
  );
}

export default ManagerHeader;
