/* ============================================
   Cart.jsx - Shopping Cart Page
   ============================================ */

import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FaTrash, FaArrowLeft, FaCheck } from 'react-icons/fa';
import '../styles/Cart.css';

function Cart() {
  const { cartItems, updateQuantity, removeFromCart, clearCart } = useContext(CartContext);

  // Calculate the final grand total
  const grandTotal = cartItems.reduce(
    (total, item) => total + (item.product.cartPrice || item.product.discountPrice) * item.quantity,
    0
  );

  const handlePurchase = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("Thank you for your purchase! Your order has been placed successfully.");
    clearCart();
  };

  return (
    <div className="page-container cart-page">

      <div className="cart-header">
        <h2>Your cart</h2>
        <div className="product-detail-back">
          <Link to="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <FaArrowLeft /> Back to Products
          </Link>
        </div>
      </div>

      <div className="cart-content">

        {/* LEFT COLUMN: Main Cart Table */}
        <div className="cart-left">
          {cartItems.length === 0 ? (
            <p className="empty-cart-message">There are no items in your cart.</p>
          ) : (
            <table className="cart-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Name</th>
                  <th>Size</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Amount</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item, index) => {
                  const { product, quantity } = item;
                  const itemPrice = product.cartPrice || product.discountPrice;
                  const itemAmount = itemPrice * quantity;
                  const cartItemId = product.selectedSize 
                    ? `${product.id}-${product.selectedSize}` 
                    : product.id;

                  return (
                    <tr key={cartItemId}>
                      <td>{index + 1}</td>
                      <td>
                        <div className="cart-item-name">
                          <img src={product.image} alt={product.name} className="cart-item-image" />
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span>{product.name}</span>
                            <span style={{ fontSize: '0.8rem', color: '#666' }}>Amount per Serving: {product.servingSize || 'N/A'}</span>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontWeight: '500' }}>{product.selectedSize || 'N/A'}</td>
                      <td>${itemPrice.toFixed(2)}</td>
                      <td>
                        <input
                          type="number"
                          className="cart-qty-input"
                          value={quantity}
                          min="1"
                          onChange={(e) => updateQuantity(cartItemId, parseInt(e.target.value) || 1)}
                        />
                      </td>
                      <td className="cart-item-amount">${itemAmount.toFixed(2)}</td>
                      <td>
                        <button
                          className="btn-remove"
                          onClick={() => removeFromCart(cartItemId)}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                        >
                          <FaTrash /> Remove
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* RIGHT COLUMN: Order Summary */}
        <div className="cart-right">
          <div className="summary-container">
            <h3>Order Summary</h3>

            {cartItems.length > 0 ? (
              <>
                <table className="summary-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Size</th>
                      <th>Qty</th>
                      <th>Final Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => {
                      const itemPrice = item.product.cartPrice || item.product.discountPrice;
                      const cartItemId = item.product.selectedSize 
                        ? `${item.product.id}-${item.product.selectedSize}` 
                        : item.product.id;
                        
                      return (
                        <tr key={cartItemId}>
                          <td className="summary-name">{item.product.name}</td>
                          <td style={{ fontWeight: '500' }}>{item.product.selectedSize || 'N/A'}</td>
                          <td>{item.quantity}</td>
                          <td>${(itemPrice * item.quantity).toFixed(2)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                <hr className="summary-divider" />

                <div className="summary-footer">
                  <div className="summary-total">
                    <span>Total:</span>
                    <span className="total-amount">${grandTotal.toFixed(2)}</span>
                  </div>
                  <button className="btn btn-primary btn-purchase" onClick={handlePurchase} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                    <FaCheck /> Purchase
                  </button>
                </div>
              </>
            ) : (
              <p style={{ color: '#777', fontSize: '0.9rem' }}>No items to summarize.</p>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

export default Cart;
