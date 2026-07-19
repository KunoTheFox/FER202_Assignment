/* ============================================
   ReviewSection.jsx - Displays fake customer reviews
   ============================================ */

import React from 'react';
import '../styles/ReviewSection.css';

const reviews = [
  {
    name: "Alice Johnson",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: "★★★★★",
    text: "The sourdough bread is absolutely amazing! Crusty on the outside and soft inside."
  },
  {
    name: "Michael Smith",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: "★★★★☆",
    text: "Great croissants. Very buttery and flaky, just like the ones in Paris."
  },
  {
    name: "Emma Williams",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: "★★★★★",
    text: "I order my daughter's birthday cake here every year. Always perfect!"
  },
  {
    name: "James Brown",
    avatar: "https://randomuser.me/api/portraits/men/46.jpg",
    rating: "★★★☆☆",
    text: "The cookies were good, but a bit too sweet for my taste."
  },
  {
    name: "Sophia Davis",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    rating: "★★★★★",
    text: "Best bakery in town! Their strawberry cheesecake is to die for."
  },
  {
    name: "William Garcia",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
    rating: "★★★★☆",
    text: "Love the multigrain baguette. Very healthy and delicious."
  }
];

function ReviewSection() {
  return (
    <section className="review-section">
      <h2 className="section-title">What Our Customers Say</h2>
      <div className="review-grid">
        {reviews.map((review, index) => (
          <div key={index} className="review-card">
            <div className="review-header">
              <img src={review.avatar} alt={review.name} className="review-avatar" />
              <div>
                <h4 className="review-name">{review.name}</h4>
                <div className="review-rating">{review.rating}</div>
              </div>
            </div>
            <p className="review-text">"{review.text}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ReviewSection;
