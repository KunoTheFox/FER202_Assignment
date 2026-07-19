/* ============================================
   ProductDetail.jsx - Customer Product Detail Page
   ============================================ */

import React, { useState, useEffect, useContext } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../services/productService';
import { CartContext } from '../context/CartContext';
import '../styles/ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError('');
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product.available) {
      addToCart(product);
      alert(`${product.name} has been added to your cart!`);
    }
  };

  if (loading) {
    return <div className="page-container"><p className="status-loading">Loading product details...</p></div>;
  }

  if (error || !product) {
    return (
      <div className="page-container">
        <p className="status-error"> {error || 'Product not found.'}</p>
        <Link to="/products" className="btn btn-secondary" style={{ marginTop: '16px' }}>
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="product-detail-back">
        <Link to="/products">← Back to Products</Link>
      </div>

      <div className="product-detail-card">
        <div className="product-detail-image-wrapper">
          <img src={product.image} alt={product.name} className="product-detail-image" />
        </div>

        <div className="product-detail-info">
          <span className="product-detail-category">{product.category}</span>
          <h1 className="product-detail-name">{product.name}</h1>

          <div style={{ color: '#f39c12', fontSize: '1.2rem' }}>
            {'★★★★★'}
            <span style={{ color: '#7a6a5a', fontSize: '0.9rem', marginLeft: '5px' }}>
              ({product.rating || '5.0'})
            </span>
          </div>

          <p className="product-detail-description">{product.description}</p>

          <div style={{ fontSize: '0.9rem', color: '#555', marginTop: '10px' }}>
            <p><strong>Ingredients:</strong> {product.ingredients || 'N/A'}</p>
            <p><strong>Size:</strong> {product.size || 'SMALL'}</p>
            <p><strong>Amount per Serving:</strong> {product.servingSize || 'N/A'}</p>
            <p>
              <strong>Status:</strong>
              <span style={{ color: product.available ? 'green' : 'red', fontWeight: 'bold', marginLeft: '5px' }}>
                {product.available ? 'In Stock' : 'Out of Stock'}
              </span>
            </p>
          </div>

          <hr className="product-detail-divider" />

          <div className="product-detail-prices">
            <div>
              <div className="product-detail-price-label">Current Price</div>
              <div className="product-detail-price-discount">${Number(product.discountPrice).toFixed(2)}</div>
            </div>
            {product.price > product.discountPrice && (
              <div style={{ marginLeft: '15px' }}>
                <div className="product-detail-price-label">Regular Price</div>
                <div className="product-detail-price-original">${Number(product.price).toFixed(2)}</div>
              </div>
            )}
          </div>

          <div className="product-detail-actions">
            <button 
              onClick={handleAddToCart} 
              className="btn btn-primary" 
              disabled={!product.available}
              style={{ 
                padding: '12px 25px', 
                fontSize: '1.1rem',
                opacity: product.available ? 1 : 0.5,
                cursor: product.available ? 'pointer' : 'not-allowed'
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
