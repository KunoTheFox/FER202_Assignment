/* ============================================
   CartContext.jsx - Global State for Shopping Cart
   ============================================ */

import React, { createContext, useState } from 'react';

// Create the Context
export const CartContext = createContext();

// Create a Provider component
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Add product to cart
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      // Check if product is already in the cart
      const existingItem = prevItems.find((item) => item.product.id === product.id);
      
      if (existingItem) {
        // If it exists, just increase the quantity by 1
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // If it doesn't exist, add it with quantity 1
        return [...prevItems, { product, quantity: 1 }];
      }
    });
  };

  // Remove product from cart entirely
  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  // Update specific quantity of a product
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return; // Prevent negative or zero quantities

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Clear the entire cart (e.g. after purchase)
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
