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

  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError('');
        const data = await getProductById(id);
        setProduct(data);
        
        // Default select the first size available
        if (data && data.size) {
          const parsedSizes = data.size.split(',').map(s => s.trim()).filter(Boolean);
          if (parsedSizes.length > 0) {
            setSelectedSize(parsedSizes[0]);
          }
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const getMultiplier = (size) => {
    if (size === 'Medium') return 1.15;
    if (size === 'Large') return 1.30;
    return 1;
  };

  const multiplier = getMultiplier(selectedSize);
  const displayPrice = product ? (product.price * multiplier).toFixed(2) : '0.00';
  const displayDiscountPrice = product ? (product.discountPrice * multiplier).toFixed(2) : '0.00';

  const handleAddToCart = () => {
    if (product.available) {
      const cartItem = {
        ...product,
        selectedSize,
        cartPrice: Number(displayDiscountPrice)
      };
      addToCart(cartItem, quantity);
      alert(`${quantity}x ${product.name} (${selectedSize}) has been added to your cart!`);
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

  const sizes = product.size ? product.size.split(',').map(s => s.trim()).filter(Boolean) : [];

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
          <h1 className="product-detail-name">{product.name}</h1>

          <div className="product-detail-prices">
            <span className="product-detail-price-discount">${displayDiscountPrice}</span>
            {product.price > product.discountPrice && (
              <span className="product-detail-price-original">${displayPrice}</span>
            )}
          </div>

          <hr className="product-detail-divider" />

          <p className="product-detail-description">{product.description}</p>
          
          <div style={{ margin: '20px 0' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#1f2937', display: 'block', marginBottom: '8px' }}>
              Size Option
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
               {sizes.map(sizeOption => (
                 <label key={sizeOption} className="size-option-label" style={{ 
                   display: 'flex', alignItems: 'center', padding: '12px 15px', 
                   border: selectedSize === sizeOption ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                   borderRadius: '6px', cursor: 'pointer', backgroundColor: selectedSize === sizeOption ? '#fdf9f5' : '#fff'
                 }}>
                   <input 
                     type="radio" 
                     name="size" 
                     value={sizeOption}
                     checked={selectedSize === sizeOption}
                     onChange={() => setSelectedSize(sizeOption)}
                     style={{ marginRight: '10px', cursor: 'pointer' }}
                   />
                   <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>{sizeOption.toUpperCase()}</span>
                 </label>
               ))}
            </div>
          </div>

          <div className="product-detail-add-section" style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '10px' }}>
            <div className="quantity-selector" style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--color-border)', borderRadius: '4px', overflow: 'hidden' }}>
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                className="qty-btn"
                style={{ padding: '10px 15px', border: 'none', background: '#f8fafc', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 'bold', color: '#334155' }}
              >-</button>
              <div className="qty-value" style={{ width: '40px', textAlign: 'center', fontSize: '1.1rem', fontWeight: 'bold' }}>{quantity}</div>
              <button 
                onClick={() => setQuantity(quantity + 1)} 
                className="qty-btn"
                style={{ padding: '10px 15px', border: 'none', background: '#f8fafc', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 'bold', color: '#334155' }}
              >+</button>
            </div>
            
            <button 
              onClick={handleAddToCart} 
              className="btn btn-primary add-to-cart-btn" 
              disabled={!product.available}
              style={{
                flex: 1,
                padding: '14px 25px', 
                fontSize: '1.1rem',
                opacity: product.available ? 1 : 0.5,
                cursor: product.available ? 'pointer' : 'not-allowed',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontWeight: 'bold'
              }}
            >
              Add to Cart
            </button>
          </div>

          <div className="product-detail-meta" style={{ fontSize: '0.9rem', color: '#555', marginTop: '30px' }}>
            <p><strong>Ingredients:</strong> {product.ingredients || 'N/A'}</p>
            <p><strong>Amount per Serving:</strong> {product.servingSize || 'N/A'}</p>
            <p>
              <strong>Status:</strong>
              <span style={{ color: product.available ? 'green' : 'red', fontWeight: 'bold', marginLeft: '5px' }}>
                {product.available ? 'In Stock' : 'Out of Stock'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
