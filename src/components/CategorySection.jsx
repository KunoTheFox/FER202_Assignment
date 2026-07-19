/* ============================================
   CategorySection.jsx - Displays bakery categories
   ============================================ */

import React from 'react';
import '../styles/CategorySection.css';

const categories = [
  {
    name: "Bread",
    description: "Sourdough, Baguette, Wheat Loaf, Brioche Loaf",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop"
  },
  {
    name: "Cookies",
    description: "Chocolate Chip, Butter Cookie, Oatmeal Cookie",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop"
  },
  {
    name: "Pastries",
    description: "Butter Croissant, Fruit Danish, Cinnamon Swirl",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop"
  },
  {
    name: "Desserts",
    description: "Cake, Cupcake, Cheesecake, Brownie",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop"
  }
];

function CategorySection() {
  return (
    <section className="category-section">
      <h2 className="section-title">Shop by Category</h2>
      <div className="category-grid">
        {categories.map((cat, index) => (
          <div key={index} className="category-card">
            <img src={cat.image} alt={cat.name} className="category-image" />
            <div className="category-info">
              <h3>{cat.name}</h3>
              <p>{cat.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;
