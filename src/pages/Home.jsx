import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import * as api from '../api';
import './Home.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const SLIDES = [
  { photo: 'photo_437@04-02-2024_22-58-25.jpg', tag: 'New Arrival',      line1: 'Crafted for',   line2: 'Eternity' },
  { photo: 'photo_499@13-02-2024_07-58-44.jpg', tag: 'Premium Quality',  line1: 'Wear Your',     line2: 'Story' },
  { photo: 'photo_311@02-01-2024_17-00-07.jpg', tag: 'Exclusive Pieces', line1: 'Gold That',     line2: 'Never Fades' },
  { photo: 'photo_541@28-02-2024_15-25-22.jpg', tag: 'Fine Jewellery',   line1: 'Elegance',      line2: 'Redefined' },
];

const CATS = [
  { id: 'rings',     name: 'Rings',     photo: 'photo_7@06-12-2023_15-35-03.jpg' },
  { id: 'necklaces', name: 'Necklaces', photo: 'photo_4@06-12-2023_14-49-04.jpg' },
  { id: 'earrings',  name: 'Earrings',  photo: 'photo_2@05-12-2023_10-20-44.jpg' },
  { id: 'bracelets', name: 'Bracelets', photo: 'photo_3@05-12-2023_10-21-22.jpg' },
  { id: 'pendants',  name: 'Pendants',  photo: 'photo_6@06-12-2023_15-34-52.jpg' },
  { id: 'sets',      name: 'Sets',      photo: 'photo_13@06-12-2023_15-37-20.jpg' },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [slide, setSlide]       = useState(0);
  const [fading, setFading]     = useState(false);

  useEffect(() => {
    const t = setInterval(() => nextSlide(), 5500);
    return () => clearInterval(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slide]);

  useEffect(() => {
    api.getFeaturedProducts()
      .then(setFeatured).catch(console.error).finally(() => setLoading(false));
  }, []);

  function goTo(i) {
    if (fading || i === slide) return;
    setFading(true);
    setTimeout(() => { setSlide(i); setFading(false); }, 500);
  }
  function nextSlide() { goTo((slide + 1) % SLIDES.length); }
  function prevSlide() { goTo((slide - 1 + SLIDES.length) % SLIDES.length); }

  const s = SLIDES[slide];

  return (
    <div className="home">

      {/* ━━━━━━━━━━━━━━ HERO ━━━━━━━━━━━━━━ */}
      <section className="hero">
        {SLIDES.map((sl, i) => (
          <div key={i} className={`hero-slide ${i === slide ? 'active' : ''}`}>
            <img src={`${API}/photos/${sl.photo}`} alt="" onError={e => { e.target.style.opacity = 0; }} />
          </div>
        ))}
        <div className="hero-overlay" />
        <div className={`hero-content container ${fading ? 'fading' : ''}`}>
          <div className="hero-inner">
            <span className="hero-eyebrow">{s.tag}</span>
            <h1 className="hero-title">
              {s.line1}<br />
              <em>{s.line2}</em>
            </h1>
            <p className="hero-sub">
              Stainless steel jewellery handcrafted in Addis Ababa.<br />
              Hypoallergenic · Tarnish-free · Built to last.
            </p>
            <div className="hero-btns">
              <Link to="/shop" className="btn btn-primary btn-lg">Shop Collection</Link>
              <Link to="/categories" className="hero-ghost-btn">Explore Categories ↗</Link>
            </div>
          </div>
        </div>
        {/* Controls */}
        <div className="hero-dots">
          {SLIDES.map((_, i) => (
            <button key={i} className={`hero-dot ${i === slide ? 'active' : ''}`} onClick={() => goTo(i)} />
          ))}
        </div>
        <button className="hero-arrow hero-arrow-l" onClick={prevSlide}>&#8592;</button>
        <button className="hero-arrow hero-arrow-r" onClick={nextSlide}>&#8594;</button>
        <div className="hero-scroll"><div className="hero-scroll-line" /></div>
      </section>

      {/* ━━━━━━━━━━━━━━ TRUST BAR ━━━━━━━━━━━━━━ */}
      <div className="trust-bar">
        <div className="container trust-bar-grid">
          {[
            { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>, t: 'Free Shipping',     s: 'On orders over 1000 Birr' },
            { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, t: 'Certified Quality', s: '100% authentic' },
            { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>, t: 'Easy Returns',      s: '30-day policy' },
            { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>, t: 'Secure Payment',   s: '100% protected' },
          ].map((item, i) => (
            <div key={i} className="trust-item">
              <span className="trust-icon">{item.icon}</span>
              <div><strong>{item.t}</strong><p>{item.s}</p></div>
            </div>
          ))}
        </div>
      </div>

      {/* ━━━━━━━━━━━━━━ CATEGORIES ━━━━━━━━━━━━━━ */}
      <section className="sect sect-cats">
        <div className="container">
          <div className="sect-head">
            <span className="sect-eye">Collections</span>
            <h2>Shop by Category</h2>
            <div className="gold-line" style={{ margin: '0.75rem auto 0' }} />
          </div>
          <div className="cats-grid">
            {CATS.map(cat => (
              <Link key={cat.id} to={`/shop/${cat.id}`} className="cat-card">
                <img
                  src={`${API}/photos/${cat.photo}`}
                  alt={cat.name}
                  onError={e => { e.target.src = `https://placehold.co/300x400/121218/d4a843?text=${cat.name}`; }}
                />
                <div className="cat-card-overlay">
                  <span className="cat-card-name">{cat.name}</span>
                  <span className="cat-card-arrow">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━ PROMO SPLIT ━━━━━━━━━━━━━━ */}
      <section className="promo-split">
        <div className="promo-split-img">
          <img
            src={`${API}/photos/photo_192@21-12-2023_13-55-20.jpg`}
            alt="Mercy jewellery"
            onError={e => { e.target.style.display = 'none'; }}
          />
        </div>
        <div className="promo-split-body">
          <span className="sect-eye">Mercy Stainless Jewellery</span>
          <h2>Handcrafted in<br /><em>Addis Ababa</em></h2>
          <p>Each piece is made from premium stainless steel — rust-proof, hypoallergenic, and built to last a lifetime. Elegance you can wear every day.</p>
          <Link to="/about" className="btn btn-ghost">Discover Our Story</Link>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━ FEATURED ━━━━━━━━━━━━━━ */}
      <section className="sect sect-featured">
        <div className="container">
          <div className="sect-head">
            <span className="sect-eye">Hand-picked for you</span>
            <h2>Featured Collection</h2>
            <div className="gold-line" style={{ margin: '0.75rem auto 0' }} />
          </div>
          {loading ? (
            <div className="loading-wrap"><div className="spinner" /></div>
          ) : (
            <div className="products-grid">
              {featured.slice(0, 8).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/shop" className="btn btn-outline btn-lg">View All Products</Link>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━ REVIEWS ━━━━━━━━━━━━━━ */}
      <section className="sect sect-reviews">
        <div className="container">
          <div className="sect-head">
            <span className="sect-eye">Happy Customers</span>
            <h2>What They Say</h2>
            <div className="gold-line" style={{ margin: '0.75rem auto 0' }} />
          </div>
          <div className="reviews-grid">
            {[
              { name: 'Selam H.',  stars: 5, text: 'The quality blew me away. My necklace still looks brand new after months of daily wear.' },
              { name: 'Meron T.',  stars: 5, text: 'Fast delivery, gorgeous packaging. The bracelet exceeded every expectation.' },
              { name: 'Tigist A.', stars: 5, text: 'Best jewellery store in Addis! The prices are fair and the quality is top-notch.' },
              { name: 'Hiwot B.',  stars: 4, text: 'Great range of styles. I get compliments every single time I wear these earrings.' },
            ].map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-stars">{'★'.repeat(r.stars)}</div>
                <p>"{r.text}"</p>
                <strong>— {r.name}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
