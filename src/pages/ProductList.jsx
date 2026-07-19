/* ============================================
   ProductList.jsx - Home / Product List Page
   - Fetches all products from the API on load
   - Displays them as a card grid
   - Allows deleting a product from this page
   ============================================ */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Import API service functions
import { getProducts, deleteProduct } from '../services/productService';

// Import page-specific styles
import '../styles/ProductList.css';

function ProductList() {
  // State: the list of all products
  const [products, setProducts] = useState([]);

  // State: true while the API request is in progress
  const [loading, setLoading] = useState(true);

  // State: holds an error message string if the request fails
  const [error, setError] = useState('');

  /* ------------------------------------------
     Fetch all products when the page first loads
  ------------------------------------------ */
  useEffect(() => {
    // Define the async function inside useEffect
    async function fetchProducts() {
      try {
        setLoading(true);
        setError('');

        // Call the service to get all products
        const data = await getProducts();

        // Save the products to state
        setProducts(data);
      } catch (err) {
        // If the fetch failed, save the error message
        setError(err.message);
      } finally {
        // Always stop the loading spinner when done
        setLoading(false);
      }
    }

    fetchProducts();
  }, []); // Empty array means this runs only once, on component mount

  /* ------------------------------------------
     Handle deleting a product
     - Shows a confirm dialog first
     - Calls the API to delete
     - Updates the list without reloading the page
  ------------------------------------------ */
  async function handleDelete(id, name) {
    // Ask the user to confirm before deleting
    const confirmed = window.confirm(
      `Are you sure you want to delete "${name}"? This cannot be undone.`
    );

    // If the user clicked Cancel, do nothing
    if (!confirmed) {
      return;
    }

    try {
      // Call the service to delete the product from the API
      await deleteProduct(id);

      // Remove the deleted product from the local state
      // so the UI updates immediately without a page reload
      const updatedProducts = products.filter(function (product) {
        return product.id !== id;
      });
      setProducts(updatedProducts);
    } catch (err) {
      // Show an alert if the delete failed
      alert('Error: ' + err.message);
    }
  }

  /* ------------------------------------------
     Render: Loading state
  ------------------------------------------ */
  if (loading) {
    return (
      <div className="page-container">
        <p className="status-loading">Loading products...</p>
      </div>
    );
  }

  /* ------------------------------------------
     Render: Error state
  ------------------------------------------ */
  if (error) {
    return (
      <div className="page-container">
        <p className="status-error">{error}</p>
      </div>
    );
  }

  /* ------------------------------------------
     Render: Empty state (no products in the database)
  ------------------------------------------ */
  if (products.length === 0) {
    return (
      <div className="page-container">
        <p className="status-empty">No products found. Add your first product!</p>
        <Link to="/add" className="btn btn-primary">
          + Add Product
        </Link>
      </div>
    );
  }

  /* ------------------------------------------
     Render: Product grid
  ------------------------------------------ */
  return (
    <div className="page-container">
      {/* Page title row */}
      <div className="product-list-header">
        <h1 className="product-list-title">Our Bakery Products</h1>
        <Link to="/add" className="btn btn-primary">
          + Add Product
        </Link>
      </div>

      {/* Grid of product cards */}
      <div className="product-grid">
        {products.map(function (product) {
          return (
            <div key={product.id} className="product-card">
              {/* Product image */}
              <img
                src={product.image}
                alt={product.name}
                className="product-card-image"
                onError={function (event) {
                  // If the image fails to load, hide it
                  event.target.style.display = 'none';
                }}
              />

              {/* Card body: category, name, price */}
              <div className="product-card-body">
                <span className="product-card-category">{product.category}</span>
                <h2 className="product-card-name">{product.name}</h2>
                <div className="product-card-prices">
                  <span className="product-card-price-original">
                    ${product.price}
                  </span>
                  <span className="product-card-price-discount">
                    ${product.discountPrice}
                  </span>
                </div>
              </div>

              {/* Card action buttons */}
              <div className="product-card-actions">
                {/* View Details button - navigates to the detail page */}
                <Link
                  to={`/product/${product.id}`}
                  className="btn btn-secondary"
                >
                  View Details
                </Link>

                {/* Delete button - calls handleDelete */}
                <button
                  className="btn btn-danger"
                  onClick={function () {
                    handleDelete(product.id, product.name);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProductList;
