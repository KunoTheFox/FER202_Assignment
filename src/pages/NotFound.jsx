/* ============================================
   Not Found (404) Page
   - Shown when the user visits a URL that does not exist
   - Provides a link to go back to the home page
   ============================================ */

import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/NotFound.css';

function NotFound() {
  return (
    <div className="not-found-container">
      <h1 className="not-found-code">404</h1>
      <h2 className="not-found-title">Page Not Found</h2>
      <p className="not-found-message">
        Oops! The page you are looking for does not exist.
      </p>
      <Link to="/" className="not-found-link">
        ← Go Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
