/* ============================================
   ProductCard.jsx - Reusable card for customer facing products
   ============================================ */

import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FaShoppingCart } from 'react-icons/fa';
import '../styles/ProductCard.css';

function ProductCard({ product, showViewProduct = false }) {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    if (product.available) {
      addToCart(product);
    }
  };

  const getMultiplier = (size) => {
    if (size === 'Medium') return 1.15;
    if (size === 'Large') return 1.30;
    return 1;
  };

  const parsedSizes = product.size ? product.size.split(',').map(s => s.trim()).filter(Boolean) : [];
  const defaultSize = parsedSizes.length > 0 ? parsedSizes[0] : 'Small';
  const multiplier = getMultiplier(defaultSize);

  const displayPrice = (product.price * multiplier).toFixed(2);
  const displayDiscountPrice = (product.discountPrice * multiplier).toFixed(2);

  return (
    <Link to={`/products/${product.id}`} className="product-card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <img src={product.image} alt={product.name} className="product-card-image" />
      <div className="product-card-content">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-name">{product.name}</h3>
        
        <div className="product-card-price-row">
          <span className="product-card-price">${displayDiscountPrice}</span>
          {product.price > product.discountPrice && (
            <span className="product-card-old-price">${displayPrice}</span>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '5px', marginBottom: '15px' }}>
          <span style={{ 
            fontSize: '0.75rem', 
            fontWeight: 'bold', 
            padding: '3px 8px', 
            borderRadius: '12px', 
            backgroundColor: product.available ? '#dcfce3' : '#fee2e2', 
            color: product.available ? '#166534' : '#991b1b',
            height: 'fit-content'
          }}>
            {product.available ? 'In Stock' : 'Out of Stock'}
          </span>
          {showViewProduct && (
            <span style={{ color: 'var(--color-primary)', fontSize: '0.9rem', fontWeight: 'bold' }}>
              View Product &rarr;
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
