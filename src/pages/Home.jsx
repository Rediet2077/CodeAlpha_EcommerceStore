import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import * as api from '../api';
import './Home.css';

// Best large portrait photos from chat export
const SLIDES = [
  { photo: 'photo_437@04-02-2024_22-58-25.jpg',  tag: 'New Arrival',       heading: 'Crafted For\nEternity' },
  { photo: 'photo_499@13-02-2024_07-58-44.jpg',  tag: 'Premium Quality',   heading: 'Wear Your\nStory' },
  { photo: 'photo_311@02-01-2024_17-00-07.jpg',  tag: 'Exclusive Pieces',  heading: 'Gold That\nNever Fades' },
  { photo: 'photo_541@28-02-2024_15-25-22.jpg',  tag: 'Fine Jewellery',    heading: 'Elegance\nRedefined' },
];

const CATS = [
  { id: 'rings',     name: 'Rings',     photo: 'photo_7@06-12-2023_15-35-03.jpg' },
  { id: 'necklaces', name: 'Necklaces', photo: 'photo_4@06-12-2023_14-49-04.jpg' },
  { id: 'earrings',  name: 'Earrings',  photo: 'photo_2@05-12-2023_10-20-44.jpg' },
  { id: 'bracelets', name: 'Bracelets', photo: 'photo_3@05-12-2023_10-21-22.jpg' },
  { id: 'pendants',  name: 'Pendants',  photo: 'photo_6@06-12-2023_15-34-52.jpg' },
  { id: 'sets',      name: 'Sets',      photo: 'photo_13@06-12-2023_15-37-20.jpg' },
];

const BASE = (process.env.REACT_APP_API_URL || 'http://localhost:5000') + '/photos/';

export default function Home() {
  const [featured, setFeatured]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [slide, setSlide]         = useState(0);
  const [animating, setAnimating] = useState(false);

  // Auto-advance hero
  useEffect(() => {
    const t = setInterval(() => changeSlide((slide + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slide]);

  useEffect(() => {
    api.getFeaturedProducts()
      .then(setFeatured)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  function changeSlide(idx) {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => { setSlide(idx); setAnimating(false); }, 600);
  }

  const current = SLIDES[slide];

  return (
    <div className="home">

      {/* ════════════════════════════════
          HERO  — full-viewport slideshow
      ════════════════════════════════ */}
      <section className="hero">
        {/* Background images stacked, only active one visible */}
        {SLIDES.map((s, i) => (
          <div
            key={i}
            className={`hero__bg ${i === slide ? 'active' : ''} ${animating && i === slide ? 'entering' : ''}`}
          >
            <img
              src={`${BASE}${s.photo}`}
              alt=""
              onError={e => { e.target.style.opacity = 0; }}
            />
          </div>
        ))}

        {/* Dark-left gradient */}
        <div className="hero__veil" />

        {/* Text content */}
        <div className="hero__body container">
          <div className="hero__text">
            <span className="hero__tag">{current.tag}</span>
            <h1 className="hero__heading">
              {current.heading.split('\n').map((line, i) => (
                <span key={i}>{line}<br /></span>
              ))}
            </h1>
            <p className="hero__sub">
              Stainless steel jewellery handcrafted in Addis Ababa.<br />
              Hypoallergenic · Tarnish-free · Timeless.
            </p>
            <div className="hero__actions">
              <Link to="/shop" className="hero__cta">Shop Collection</Link>
              <Link to="/categories" className="hero__cta hero__cta--ghost">Explore Categories</Link>
            </div>
          </div>
        </div>

        {/* Dot navigation */}
        <div className="hero__dots">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`hero__dot ${i === slide ? 'active' : ''}`}
              onClick={() => changeSlide(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Arrow navigation */}
        <button className="hero__arrow hero__arrow--l" onClick={() => changeSlide((slide - 1 + SLIDES.length) % SLIDES.length)}>&#8592;</button>
        <button className="hero__arrow hero__arrow--r" onClick={() => changeSlide((slide + 1) % SLIDES.length)}>&#8594;</button>

        {/* Scroll hint */}
        <div className="hero__scroll-hint">
          <span>Scroll</span>
          <div className="hero__scroll-line" />
        </div>
      </section>

      {/* ════════════════════════════════
          TRUST BAR
      ════════════════════════════════ */}
      <div className="trust-bar">
        <div className="container trust-bar__inner">
          {[
            { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>, label: 'Free Shipping',      sub: 'Orders over 1000 Birr' },
            { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, label: 'Certified Quality',  sub: '100% authentic' },
            { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>, label: 'Easy Returns',       sub: '30-day policy' },
            { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>, label: 'Secure Payment',    sub: '100% protected' },
          ].map((item, i) => (
            <div key={i} className="trust-item">
              <span className="trust-item__icon">{item.icon}</span>
              <div>
                <strong>{item.label}</strong>
                <p>{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════
          CATEGORIES — photo grid
      ════════════════════════════════ */}
      <section className="section-cats">
        <div className="container">
          <div className="sec-header">
            <p className="sec-header__eye">Collections</p>
            <h2>Shop by Category</h2>
          </div>

          <div className="cats-grid">
            {CATS.map(cat => (
              <Link key={cat.id} to={`/shop/${cat.id}`} className="cat-tile">
                <img
                  src={`${BASE}${cat.photo}`}
                  alt={cat.name}
                  onError={e => { e.target.src = 'https://via.placeholder.com/400x500/f0ebe0/c9a84c?text=' + cat.name; }}
                />
                <div className="cat-tile__overlay">
                  <span>{cat.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          PROMO BANNER
      ════════════════════════════════ */}
      <section className="promo-banner">
        <div className="promo-banner__img">
          <img
            src={`${BASE}photo_192@21-12-2023_13-55-20.jpg`}
            alt="Mercy jewellery"
            onError={e => { e.target.style.display = 'none'; }}
          />
        </div>
        <div className="promo-banner__content">
          <p className="promo-banner__eye">Mercy Stainless Jewellery</p>
          <h2>Handcrafted in<br /><em>Addis Ababa</em></h2>
          <p className="promo-banner__text">
            Each piece is made with premium stainless steel —<br />
            rust-proof, hypoallergenic and built to last a lifetime.
          </p>
          <Link to="/about" className="hero__cta">Our Story</Link>
        </div>
      </section>

      {/* ════════════════════════════════
          FEATURED PRODUCTS
      ════════════════════════════════ */}
      <section className="section-featured">
        <div className="container">
          <div className="sec-header">
            <p className="sec-header__eye">Hand-picked for you</p>
            <h2>Featured Collection</h2>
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

      {/* ════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════ */}
      <section className="section-reviews">
        <div className="container">
          <div className="sec-header">
            <p className="sec-header__eye">Happy Customers</p>
            <h2>What They Say</h2>
          </div>
          <div className="reviews-grid">
            {[
              { name: 'Selam H.',  stars: 5, text: 'The quality is incredible. My necklace still looks brand new after months of daily wear.' },
              { name: 'Meron T.',  stars: 5, text: 'Fast delivery, beautifully packaged. The bracelet set exceeded my expectations.' },
              { name: 'Tigist A.', stars: 5, text: 'Best jewellery store in Addis! Affordable and the quality is top-notch.' },
              { name: 'Hiwot B.',  stars: 4, text: 'Great range of styles. My earrings get compliments every time I wear them.' },
            ].map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-card__stars">{'★'.repeat(r.stars)}</div>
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
