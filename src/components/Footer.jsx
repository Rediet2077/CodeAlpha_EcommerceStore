import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  function subscribe(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail('');
  }

  return (
    <footer className="ftr">
      <div className="ftr__top container">
        <div className="ftr__news">
          <h3>Be first to see <em>new pieces</em></h3>
          <p>New arrivals and restocks, sent sparingly.</p>
          {done ? (
            <p className="ftr__thanks">Thank you, you're on the list.</p>
          ) : (
            <form onSubmit={subscribe} className="ftr__form">
              <input
                type="email" required placeholder="Your email address"
                value={email} onChange={e => setEmail(e.target.value)} aria-label="Email address"
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
        </div>

        <div className="ftr__cols">
          <div>
            <h4>Shop</h4>
            <ul>
              <li><Link to="/shop">All jewellery</Link></li>
              <li><Link to="/shop/earrings">Earrings</Link></li>
              <li><Link to="/shop/necklaces">Necklaces</Link></li>
              <li><Link to="/shop/sets">Sets</Link></li>
              <li><Link to="/shop/bracelets">Bracelets</Link></li>
            </ul>
          </div>
          <div>
            <h4>Help</h4>
            <ul>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/orders">Track an order</Link></li>
              <li><Link to="/faq">Returns</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Mercy</h4>
            <ul>
              <li><Link to="/about">Our story</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="ftr__mark" aria-hidden="true">Mercy</div>

      <div className="ftr__bottom container">
        <p>© {new Date().getFullYear()} Mercy Stainless Jewellery · Addis Ababa, Ethiopia</p>
        <p>Hypoallergenic · Tarnish-resistant · Made to be worn daily</p>
      </div>
    </footer>
  );
}
