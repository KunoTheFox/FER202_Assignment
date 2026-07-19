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
  const addToCart = (product, quantity = 1) => {
    setCartItems((prevItems) => {
      // Use a composite key (id + size) if size exists
      const cartItemId = product.selectedSize 
        ? `${product.id}-${product.selectedSize}` 
        : product.id;

      // Check if product is already in the cart with the same size
      const existingItemIndex = prevItems.findIndex((item) => {
        const itemId = item.product.selectedSize 
          ? `${item.product.id}-${item.product.selectedSize}` 
          : item.product.id;
        return itemId === cartItemId;
      });
      
      if (existingItemIndex >= 0) {
        // If it exists, increase the quantity
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex].quantity += quantity;
        return updatedItems;
      } else {
        // If it doesn't exist, add it
        return [...prevItems, { product, quantity }];
      }
    });
  };

  // Remove product from cart entirely
  const removeFromCart = (cartItemId) => {
    setCartItems((prevItems) => prevItems.filter((item) => {
      const itemId = item.product.selectedSize 
          ? `${item.product.id}-${item.product.selectedSize}` 
          : item.product.id;
      return itemId !== cartItemId;
    }));
  };

  // Update specific quantity of a product
  const updateQuantity = (cartItemId, newQuantity) => {
    if (newQuantity < 1) return; // Prevent negative or zero quantities

    setCartItems((prevItems) =>
      prevItems.map((item) => {
        const itemId = item.product.selectedSize 
          ? `${item.product.id}-${item.product.selectedSize}` 
          : item.product.id;
        if (itemId === cartItemId) {
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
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
