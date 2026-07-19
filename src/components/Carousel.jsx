/* ============================================
   Carousel.jsx - Hero Carousel for Homepage
   - Auto slides through images
   - Previous/Next controls
   - Indicators (dots)
   ============================================ */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import '../styles/Carousel.css';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&h=600&fit=crop",
    title: "Fresh Baked Every Morning",
    subtitle: "Experience the delightful taste of traditional artisan baking, crafted with passion and the finest organic ingredients to start your day right."
  },
  {
    image: "https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?w=1200&h=600&fit=crop",
    title: "Sweet Treats & Pastries",
    subtitle: "Indulge in our delicious, handcrafted desserts and pastries. Perfect for any celebration, afternoon tea, or simply treating yourself to something special."
  },
  {
    image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=1200&h=600&fit=crop",
    title: "Artisan Breads",
    subtitle: "Made with natural sourdough starters and slow-fermented for maximum flavor, our rustic breads offer a perfect crispy crust and a tender, airy crumb."
  }
];

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
    }, 5000); // Change slide every 5 seconds

    // Cleanup timer when component unmounts
    return () => clearInterval(timer);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? slides.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === slides.length - 1 ? 0 : currentIndex + 1);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="carousel">
      {/* Slide Image */}
      <div
        className="carousel-inner"
        style={{ backgroundImage: `url(${slides[currentIndex].image})` }}
      >
        {/* Dark overlay to make text readable */}
        <div className="carousel-overlay"></div>

        {/* Text Content */}
        <div className="carousel-content">
          <h1>{slides[currentIndex].title}</h1>
          <p>{slides[currentIndex].subtitle}</p>
          <Link to="/products" className="btn btn-primary btn-large">
            View Products
          </Link>
        </div>
      </div>

      {/* Left/Right Controls */}
      <button className="carousel-control left" onClick={goToPrevious}>
        <FaChevronLeft />
      </button>
      <button className="carousel-control right" onClick={goToNext}>
        <FaChevronRight />
      </button>

      {/* Dots/Indicators */}
      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default Carousel;
