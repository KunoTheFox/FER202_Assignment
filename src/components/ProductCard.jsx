/* ============================================
   ProductCard.jsx - Reusable card for customer facing products
   ============================================ */

import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FaShoppingCart } from 'react-icons/fa';
import '../styles/ProductCard.css';

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    if (product.available) {
      addToCart(product);
    }
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-card-image" />
      <div className="product-card-content">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-name">{product.name}</h3>
        
        <div className="product-card-price-row">
          <span className="product-card-price">${product.discountPrice.toFixed(2)}</span>
          {product.price > product.discountPrice && (
            <span className="product-card-old-price">${product.price.toFixed(2)}</span>
          )}
        </div>

        <div style={{ marginTop: '5px', marginBottom: '15px' }}>
          <span style={{ 
            fontSize: '0.75rem', 
            fontWeight: 'bold', 
            padding: '3px 8px', 
            borderRadius: '12px', 
            backgroundColor: product.available ? '#dcfce3' : '#fee2e2', 
            color: product.available ? '#166534' : '#991b1b' 
          }}>
            {product.available ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <div className="product-card-actions">
          <Link to={`/products/${product.id}`} className="btn btn-secondary">
            View Detail
          </Link>
          <button 
            onClick={handleAddToCart} 
            className="btn btn-primary" 
            disabled={!product.available}
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '5px',
              opacity: product.available ? 1 : 0.5,
              cursor: product.available ? 'pointer' : 'not-allowed'
            }}
          >
            <FaShoppingCart /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
