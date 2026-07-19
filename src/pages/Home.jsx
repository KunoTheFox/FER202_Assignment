/* ============================================
   Home.jsx - Customer Homepage
   ============================================ */

import React, { useState, useEffect } from 'react';
import Carousel from '../components/Carousel';
import AboutSection from '../components/AboutSection';
import CategorySection from '../components/CategorySection';
import ReviewSection from '../components/ReviewSection';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/productService';
import { Link } from 'react-router-dom';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  return (
    <div>
      {/* 1. Hero Carousel */}
      <Carousel />

      {/* 2. Bakery Categories */}
      <CategorySection />

      {/* 3. Our Best Sellers */}
      <section className="page-container" style={{ paddingTop: '20px' }}>
        <div style={{ position: 'relative', marginBottom: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <h2 style={{ fontSize: '2.2rem', color: 'var(--color-secondary)', margin: 0 }}>
            Our Best Sellers
          </h2>
          <Link 
            to="/products" 
            className="btn btn-primary" 
            style={{ position: 'absolute', right: 0, textDecoration: 'none' }}
          >
            View All Products
          </Link>
        </div>

        {loading && <p className="status-loading">Loading products...</p>}
        {error && <p className="status-error">{error}</p>}

        {!loading && !error && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' }}>
            {products.slice(0, 8).map(product => (
              <ProductCard key={product.id} product={product} showViewProduct={true} />
            ))}
          </div>
        )}
      </section>

      {/* 4. About Us Section */}
      <AboutSection />

      {/* 5. Customer Reviews */}
      <ReviewSection />


    </div>
  );
}

export default Home;
