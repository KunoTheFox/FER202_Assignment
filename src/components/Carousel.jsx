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
    image: "https://imgs.search.brave.com/y9PhwOm14h3IegBPVStn33Z9PrNyzFU9_LO-5dTYtz8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTg0/MDk2Mzk0L3Bob3Rv/L3B1dHRpbmctYnVu/cy1pbi1vdmVuLmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz1u/MWo3ZEdSWVNqeFhW/RDVRQWFDU0Q2RlZm/N29kZEZJemx1cjJB/SVBKSVJ3PQ",
    title: "Fresh Baked Every Morning",
    subtitle: "Experience the delightful taste of traditional artisan baking, crafted with passion and the finest organic ingredients to start your day right."
  },
  {
    image: "https://imgs.search.brave.com/a7DONIZpgbRSt_C_aIOKMWb6e_MB22fiHTV7kWP2vik/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA5LzExLzM5LzAx/LzM2MF9GXzkxMTM5/MDE0MV84cHZ1WnRi/YVRTajhRMHJKdGc2/RGVCVGZvR0Y4WjRp/WC5qcGc",
    title: "Sweet Treats & Pastries",
    subtitle: "Indulge in our delicious, handcrafted desserts and pastries. Perfect for any celebration, afternoon tea, or simply treating yourself to something special."
  },
  {
    image: "https://imgs.search.brave.com/Wy0O6QdTw0ar_67r6Id3MNZuDeumhr2dBYSCWjbMbrc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tcGhv/dG8vY29va2llcy12/YXJpb3VzLWZsYXZv/cnNfMTE2MDIzMS0y/NzgzMy5qcGc_c2Vt/dD1haXNfaHlicmlk/Jnc9NzQwJnE9ODA",
    title: "Signature Cookies",
    subtitle: "Discover our variety of handcrafted cookies, baked to golden perfection. From classic chocolate chip to our specialty almond biscotti."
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
      {/* Slide Images with Fade Animation */}
      <div className="carousel-inner">
        {slides.map((slide, index) => (
          <img
            key={index}
            src={slide.image}
            alt={slide.title}
            style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              opacity: index === currentIndex ? 1 : 0,
              transition: 'opacity 0.8s ease-in-out'
            }}
          />
        ))}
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
