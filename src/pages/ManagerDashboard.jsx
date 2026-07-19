/* ============================================
   ManagerDashboard.jsx - Manager Dashboard Page
   - Shows all products
   - Provides Search, Filter (Category), and Sort (Price)
   - Allows Editing and Deleting products
   ============================================ */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, deleteProduct } from '../services/productService';
import '../styles/ProductList.css'; // Reusing some grid styles
import '../styles/ManagerDashboard.css';

function ManagerDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');
  const [sortOrder, setSortOrder] = useState(''); // 'asc' or 'desc'

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id);
        // Remove from local state
        setProducts(products.filter(p => p.id !== id));
      } catch (err) {
        alert('Failed to delete: ' + err.message);
      }
    }
  };

  // 1. Filter by search term
  let displayedProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 2. Filter by category
  if (selectedCategory !== 'All') {
    displayedProducts = displayedProducts.filter(p => p.category === selectedCategory);
  }

  // 3. Filter by availability
  if (selectedAvailability !== 'All') {
    const isAvail = selectedAvailability === 'In Stock';
    displayedProducts = displayedProducts.filter(p => p.available === isAvail);
  }

  // 4. Filter by size
  if (selectedSize !== 'All') {
    displayedProducts = displayedProducts.filter(p => p.size && p.size.includes(selectedSize));
  }

  // 5. Sort by price
  if (sortOrder === 'asc') {
    displayedProducts.sort((a, b) => a.discountPrice - b.discountPrice);
  } else if (sortOrder === 'desc') {
    displayedProducts.sort((a, b) => b.discountPrice - a.discountPrice);
  }

  return (
    <div className="page-container">
      <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '2.5rem', color: 'var(--color-secondary)', marginBottom: '30px', borderBottom: '2px solid var(--color-border)', paddingBottom: '10px' }}>Manager Dashboard</h2>

      <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        {/* Left Sidebar Filter */}
        <div style={{ width: '250px', flexShrink: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px', marginBottom: '20px' }}>
            <h3 style={{ margin: 0, fontSize: '1.5rem', fontFamily: 'Georgia, serif', color: 'var(--color-secondary)' }}>
              Filter By
            </h3>
            <span
              style={{ fontSize: '0.8rem', color: '#64748b', textDecoration: 'underline', cursor: 'pointer' }}
              onClick={() => { setSearchTerm(''); setSelectedCategory('All'); setSelectedAvailability('All'); setSelectedSize('All'); }}
            >
              Clear all
            </span>
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '10px', color: '#334155' }}>SEARCH</label>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '4px',
                border: '1px solid #cbd5e1',
                outline: 'none',
                fontSize: '0.9rem'
              }}
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '10px', color: '#334155' }}>CATEGORY</label>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {['All Categories', 'Bread', 'Pastries', 'Desserts', 'Cookies'].map((cat) => {
                const value = cat === 'All Categories' ? 'All' : cat;
                return (
                  <li key={cat} style={{ marginBottom: '12px' }}>
                    <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', color: '#475569', fontSize: '0.95rem' }}>
                      <input
                        type="radio"
                        name="category"
                        value={value}
                        checked={selectedCategory === value}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        style={{ cursor: 'pointer' }}
                      />
                      {cat}
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '10px', color: '#334155' }}>AVAILABILITY</label>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {['All', 'In Stock', 'Out of Stock'].map((status) => (
                <li key={status} style={{ marginBottom: '12px' }}>
                  <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', color: '#475569', fontSize: '0.95rem' }}>
                    <input
                      type="radio"
                      name="availability"
                      value={status}
                      checked={selectedAvailability === status}
                      onChange={(e) => setSelectedAvailability(e.target.value)}
                      style={{ cursor: 'pointer' }}
                    />
                    {status}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '10px', color: '#334155' }}>SIZE</label>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {['All', 'Small', 'Medium', 'Large'].map((size) => (
                <li key={size} style={{ marginBottom: '12px' }}>
                  <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', color: '#475569', fontSize: '0.95rem' }}>
                    <input
                      type="radio"
                      name="size"
                      value={size}
                      checked={selectedSize === size}
                      onChange={(e) => setSelectedSize(e.target.value)}
                      style={{ cursor: 'pointer' }}
                    />
                    {size}
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Side - Data Table */}
        <div style={{ flexGrow: 1, minWidth: '300px' }}>

          {/* ---- PRODUCT LIST SECTION ---- */}
          {loading && <p className="status-loading">Loading products...</p>}
          {error && <p className="status-error"> {error}</p>}

          {!loading && !error && displayedProducts.length === 0 && (
            <p className="status-empty">No products found matching your criteria.</p>
          )}

          {!loading && !error && displayedProducts.length > 0 && (
            <div style={{ overflowX: 'auto', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
                <thead style={{ backgroundColor: '#2c3e50', color: '#fff' }}>
                  <tr>
                    <th style={{ padding: '15px 20px', fontWeight: '600', letterSpacing: '0.5px' }}>ID</th>
                    <th style={{ padding: '15px 20px', fontWeight: '600', letterSpacing: '0.5px' }}>Image</th>
                    <th style={{ padding: '15px 20px', fontWeight: '600', letterSpacing: '0.5px' }}>Product Name</th>
                    <th style={{ padding: '15px 20px', fontWeight: '600', letterSpacing: '0.5px' }}>Category</th>
                    <th style={{ padding: '15px 20px', fontWeight: '600', letterSpacing: '0.5px' }}>Status</th>
                    <th style={{ padding: '15px 20px', fontWeight: '600', letterSpacing: '0.5px' }}>Price</th>
                    <th style={{ padding: '15px 20px', fontWeight: '600', letterSpacing: '0.5px', textAlign: 'center' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedProducts.map((product, index) => (
                    <tr key={product.id} style={{
                      borderBottom: '1px solid #e2e8f0',
                      backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8fafc',
                      transition: 'background-color 0.2s'
                    }}>
                      <td style={{ padding: '15px 20px', color: '#64748b', fontSize: '0.9rem', fontWeight: 'bold' }}>
                        #{product.id.toString().substring(0, 5)}
                      </td>
                      <td style={{ padding: '15px 20px' }}>
                        <img
                          src={product.image}
                          alt={product.name}
                          style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                        />
                      </td>
                      <td style={{ padding: '15px 20px', fontWeight: '500', color: '#1e293b' }}>
                        {product.name}
                      </td>
                      <td style={{ padding: '15px 20px' }}>
                        <span style={{
                          backgroundColor: '#e2e8f0',
                          color: '#475569',
                          padding: '4px 10px',
                          borderRadius: '20px',
                          fontSize: '0.8rem',
                          fontWeight: '600'
                        }}>
                          {product.category}
                        </span>
                      </td>
                      <td style={{ padding: '15px 20px' }}>
                        <span style={{ color: product.available ? 'green' : 'red', fontWeight: 'bold' }}>
                          {product.available ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td style={{ padding: '15px 20px' }}>
                        <div style={{ color: '#10b981', fontWeight: 'bold' }}>${product.discountPrice.toFixed(2)}</div>
                        {product.price > product.discountPrice && (
                          <div style={{ color: '#94a3b8', fontSize: '0.8rem', textDecoration: 'line-through' }}>
                            ${product.price.toFixed(2)}
                          </div>
                        )}
                      </td>
                      <td style={{ padding: '15px 20px', textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                          <Link
                            to={`/manager/edit/${product.id}`}
                            className="btn btn-secondary"
                            style={{ padding: '6px 12px', fontSize: '0.85rem' }}
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="btn btn-danger"
                            style={{ padding: '6px 12px', fontSize: '0.85rem' }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManagerDashboard;
