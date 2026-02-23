import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h3 className="footer-logo">Mercy Jewellery</h3>
          <p>
            Premium stainless steel jewellery crafted in Ethiopia.
            Elegance that lasts a lifetime.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="TikTok">🎵</a>
          </div>
        </div>
        <div className="footer-links-group">
          <h4>Shop</h4>
          <ul>
            <li><Link to="/">All Products</Link></li>
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to="/cart">Cart</Link></li>
          </ul>
        </div>
        <div className="footer-links-group">
          <h4>Account</h4>
          <ul>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/Register">Register</Link></li>
            <li><Link to="/profile">Profile</Link></li>
          </ul>
        </div>
        <div className="footer-links-group">
          <h4>Contact</h4>
          <ul>
            <li>📧 info@mercyjewellery.com</li>
            <li>📱 +251 912 345 678</li>
            <li>📍 Addis Ababa, Ethiopia</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} Mercy Stainless Jewellery. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
