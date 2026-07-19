/* ============================================
   Products.jsx - Customer Product List Page
   ============================================ */

import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/productService';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filtering & Sorting State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');
  const [sortOrder, setSortOrder] = useState('');

  // Fetch all products on mount
  useEffect(() => {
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
    fetchProducts();
  }, []);

  // Filter and Sort Logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? product.category === selectedCategory : true;
    
    let matchesAvailability = true;
    if (selectedAvailability !== 'All') {
      matchesAvailability = selectedAvailability === 'In Stock' ? product.available : !product.available;
    }

    let matchesSize = true;
    if (selectedSize !== 'All') {
      matchesSize = product.size && product.size.includes(selectedSize);
    }

    return matchesSearch && matchesCategory && matchesAvailability && matchesSize;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === 'low-high') return a.discountPrice - b.discountPrice;
    if (sortOrder === 'high-low') return b.discountPrice - a.discountPrice;
    return 0; // 'default'
  });

  return (
    <div style={{ width: '100%', overflowX: 'hidden' }}>
      {/* Full-width Banner */}
      <div style={{
        display: 'flex',
        width: '100%',
        height: '300px',
        backgroundColor: 'var(--color-secondary)',
      }}>
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingLeft: '10%',
        }}>
          <h1 style={{
            fontSize: '3.5rem',
            color: 'var(--color-bg)',
            fontFamily: 'Georgia, serif',
            margin: 0,
            fontWeight: 'normal',
            letterSpacing: '1px'
          }}>
            All Products
          </h1>
          <p style={{
            fontSize: '1.2rem',
            color: 'var(--color-bg)'
          }}>
            Discover our complete collection of freshly baked goods and sweet treats.
          </p>
        </div>
        <div style={{
          flex: 1,
          backgroundImage: 'url("https://imgs.search.brave.com/Nj4N2Yp_8nJ3rG1E9uEpkOZCIzRSWDYt81EukZtePp0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjIv/MTQ0LzY5Ny9zbWFs/bC9iYWtlcnktaW50/ZXJpb3Itd2l0aC1k/aXNwbGF5LWNvdW50/ZXJzLWZ1bGwtb2Yt/c2NydW1wdGlvdXMt/YnJlYWQtYW5kLXBh/c3RyaWVzLXNob3At/YS1wYXRpc3Nlcmll/LW9yLWJha2VyeS13/aXRoLWNyb2lzc2Fu/dHMtYXBwbGUtcGll/cy13YWZmbGVzLWFu/ZC1jaHVycm9zLWZy/ZXNobHktYmFrZWQt/cGFzdHJpZXMtZ2Vu/ZXJhdGl2ZS1haS1w/aG90by5qcGc")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}></div>
      </div>

      <div className="page-container" style={{ marginTop: '40px' }}>
        <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start', flexWrap: 'wrap' }}>

          {/* Left Sidebar Filter */}
          <div style={{ width: '250px', flexShrink: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px', marginBottom: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '1.5rem', fontFamily: 'Georgia, serif', color: 'var(--color-secondary)' }}>
                Filter By
              </h3>
              <span
                style={{ fontSize: '0.8rem', color: '#64748b', textDecoration: 'underline', cursor: 'pointer' }}
                onClick={() => { setSearchTerm(''); setSelectedCategory(''); setSelectedAvailability('All'); setSelectedSize('All'); }}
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
                  const value = cat === 'All Categories' ? '' : cat;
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

          {/* Right Side - Products */}
          <div style={{ flexGrow: 1, minWidth: '300px' }}>

            {/* Top Bar for Sorting */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                style={{
                  padding: '10px 16px',
                  border: '1px solid #333',
                  fontSize: '0.85rem',
                  outline: 'none',
                  backgroundColor: 'transparent',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  letterSpacing: '1px'
                }}
              >
                <option value="">RECOMMENDED</option>
                <option value="low-high">PRICE: LOW TO HIGH</option>
                <option value="high-low">PRICE: HIGH TO LOW</option>
              </select>
            </div>

            {loading && <p className="status-loading">Loading products...</p>}
            {error && <p className="status-error">{error}</p>}

            {!loading && !error && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
                {sortedProducts.length > 0 ? (
                  sortedProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))
                ) : (
                  <p className="status-empty" style={{ gridColumn: '1 / -1' }}>No products match your criteria.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;
