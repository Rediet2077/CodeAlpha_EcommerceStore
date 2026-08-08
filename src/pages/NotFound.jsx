import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function NotFound() {
  return (
    <div className="nf-page">
      <div className="nf-bg">
        <img src={`${API}/photos/photo_541@28-02-2024_15-25-22.jpg`} alt="" onError={e => { e.target.style.display = 'none'; }} />
      </div>
      <div className="nf-overlay" />
      <div className="nf-content">
        <span className="nf-code">404</span>
        <h1 className="nf-title">Page Not Found</h1>
        <p className="nf-sub">The page you're looking for has moved, been removed, or doesn't exist.</p>
        <div className="nf-actions">
          <Link to="/" className="btn btn-primary btn-lg">Back to Home</Link>
          <Link to="/shop" className="btn btn-ghost btn-lg">Browse Jewellery</Link>
        </div>
      </div>
    </div>
  );
}
