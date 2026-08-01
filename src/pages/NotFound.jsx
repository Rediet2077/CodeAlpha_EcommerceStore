import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="not-found container">
      <div className="not-found__text">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>Oops. The page you're looking for doesn't seem to exist.</p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn-primary">Go to Homepage</Link>
          <Link to="/shop" className="btn btn-outline">Browse Products</Link>
        </div>
      </div>
      <div className="not-found__image">
        <div className="not-found__rings">💍 💍</div>
      </div>
    </div>
  );
}
