/* ============================================
   App.js - Application Root
   - Sets up React Router with BrowserRouter
   - Defines all routes for the Bakery Shop
   - Renders the Header on every page
   ============================================ */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import the shared header and footer components
import Header from './components/Header';
import Footer from './components/Footer';

// Import Cart Provider
import { CartProvider } from './context/CartContext';

// Import all page components
import Home             from './pages/Home';
import Products         from './pages/Products';
import ProductDetail    from './pages/ProductDetail';
import Login            from './pages/Login';
import ManagerDashboard from './pages/ManagerDashboard';
import AddProduct       from './pages/AddProduct';
import EditProduct      from './pages/EditProduct';
import Cart             from './pages/Cart';
import NotFound         from './pages/NotFound';

// Import global styles
import './styles/global.css';

function App() {
  return (
    // Wrap entire app in CartProvider to give global access to the shopping cart
    <CartProvider>
      {/* BrowserRouter enables client-side navigation with clean URLs */}
      <BrowserRouter>
        {/* Header is displayed on every page */}
        <Header />

      {/* Main content area - changes based on the URL */}
      <main className="main-content">
        <Routes>
          {/* ---- PUBLIC ROUTES (Customer) ---- */}
          {/* Home page */}
          <Route path="/" element={<Home />} />

          {/* Product List page */}
          <Route path="/products" element={<Products />} />

          {/* Detail page */}
          <Route path="/products/:id" element={<ProductDetail />} />

          {/* Cart page */}
          <Route path="/cart" element={<Cart />} />

          {/* Login page */}
          <Route path="/login" element={<Login />} />

          {/* ---- MANAGER ROUTES (Dashboard) ---- */}
          {/* Manager Dashboard (Product List with CRUD) */}
          <Route path="/manager" element={<ManagerDashboard />} />

          {/* Add product */}
          <Route path="/manager/add" element={<AddProduct />} />

          {/* Edit product */}
          <Route path="/manager/edit/:id" element={<EditProduct />} />

          {/* ---- NOT FOUND ---- */}
          {/* 404 page - shown for any unrecognized URL */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Footer is displayed on every page */}
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;