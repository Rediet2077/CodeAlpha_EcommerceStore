import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top container">

        {/* Brand */}
        <div className="footer__col footer__brand">
          <div className="footer__logo">
            <div className="logo-icon">M</div>
            <span className="logo-text">Mercy</span>
          </div>
          <p>Exquisite stainless jewellery crafted to perfection. Elegance that speaks forever.</p>
          <div className="footer__socials">
            <a href="#!" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#!" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#!" aria-label="Twitter">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div className="footer__col">
          <h4>Customer Service</h4>
          <ul>
            <li><Link to="/faq">FAQs</Link></li>
            <li><Link to="/orders">Track Order</Link></li>
            <li><Link to="/faq">Returns & Refunds</Link></li>
            <li><Link to="/faq">Shipping Info</Link></li>
            <li><Link to="/contact">Help Center</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer__col">
          <h4>Contact Us</h4>
          <div className="footer__contact-list" style={{ paddingLeft: 0, listStyle: 'none' }}>
            <li>22, Addis Ababa, Ethiopia</li>
            <li>support@mercy.com</li>
            <li>+251 11 234 5678</li>
            <li>Mon – Sat: 9:00 AM – 7:00 PM</li>
          </div>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>© {new Date().getFullYear()} Mercy Stainless Jewellery. All rights reserved.</p>
        <div className="footer__payments">
          <span>Visa</span>
          <span>Mastercard</span>
          <span>PayPal</span>
          <span>Cash on Delivery</span>
        </div>
      </div>
    </footer>
  );
}
