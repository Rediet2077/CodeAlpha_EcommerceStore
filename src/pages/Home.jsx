import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import * as api from '../api';
import './Home.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';
const photo = f => `${API}/photos/${f}`;

const SIG_IMGS   = ['photo_393@17-01-2024_22-07-38.jpg', 'photo_516@21-02-2024_21-59-43.jpg'];
// Curated spotlight products (all exist in products.json)
const SPOTLIGHT  = [266, 516, 393];
const NEW_ID     = 588;
const STATEMENT  = 801;

const Svg = ({ children, size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const FEATURES = [
  { t: 'Stainless Steel', s: 'Hypoallergenic', icon: <Svg><path d="M24 5 8 12v11c0 10 7 17 16 20 9-3 16-10 16-20V12z" /><path d="m17 24 5 5 9-10" /></Svg> },
  { t: 'Tarnish-Resistant', s: 'Made for daily wear', icon: <Svg><path d="M24 6 28 18l12 1-9 8 3 12-10-7-10 7 3-12-9-8 12-1z" /></Svg> },
  { t: 'Free Delivery', s: 'Orders over 1,000 Birr', icon: <Svg><path d="M5 12h24v20H5zM29 20h8l5 6v6H29z" /><circle cx="14" cy="34" r="3.5" /><circle cx="35" cy="34" r="3.5" /></Svg> },
  { t: 'Secure Checkout', s: 'Order with confidence', icon: <Svg><rect x="6" y="12" width="36" height="24" rx="4" /><path d="M6 20h36M13 29h8" /></Svg> },
  { t: 'New Styles', s: 'Added often', icon: <Svg><path d="M24 6v36M6 24h36M11 11l26 26M37 11 11 37" /></Svg> },
];

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="13 6 19 12 13 18" /></svg>
);

export default function Home() {
  const [spot, setSpot]       = useState([]);
  const [newP, setNewP]       = useState(null);
  const [stmt, setStmt]       = useState(null);
  const [featured, setFeatured] = useState([]);
  const [counts, setCounts]   = useState(0);
  const [slide, setSlide]     = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    document.body.classList.add('is-home');
    return () => document.body.classList.remove('is-home');
  }, []);

  useEffect(() => {
    Promise.all(SPOTLIGHT.map(id => api.getProduct(id).catch(() => null))).then(r => setSpot(r.filter(Boolean)));
    api.getProduct(NEW_ID).then(setNewP).catch(() => {});
    api.getProduct(STATEMENT).then(setStmt).catch(() => {});
    api.getFeaturedProducts().then(setFeatured).catch(() => {});
    api.getCategories().then(c => setCounts(c.reduce((a, b) => a + b.count, 0))).catch(() => {});
  }, []);

  useEffect(() => {
    if (spot.length < 2) return undefined;
    timer.current = setInterval(() => setSlide(s => (s + 1) % spot.length), 6000);
    return () => clearInterval(timer.current);
  }, [spot.length]);

  const sp = spot[slide];

  return (
    <div className="home">
      <div className="container">

        {/* ── HERO ─────────────────────────────── */}
        <section className="hero3">
          <div className="hero3__copy">
            <span className="eyebrow">CRAFTED TO PERFECTION</span>
            <h1>Timeless Elegance <em>Stainless Collection</em></h1>
            <p>Experience jewellery that keeps its shine, day after day.</p>
            <div className="hero3__cta">
              <Link to="/shop" className="btn btn-primary btn-lg">Explore Collection <Arrow /></Link>
              <Link to="/about" className="hero3__story">
                <span className="hero3__play"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l14-8z" /></svg></span>
                Our Story
              </Link>
            </div>
            <dl className="hero3__stats">
              <div><dt>{counts || 400}+</dt><dd>Pieces in Store</dd></div>
              <div><dt>6</dt><dd>Collections</dd></div>
              <div><dt>100%</dt><dd>Stainless Steel</dd></div>
              <div><dt>1,000</dt><dd>Birr Free Delivery</dd></div>
            </dl>
          </div>

          {sp && (
            <aside className="hero3__card card" aria-live="polite">
              <div className="hero3__card-copy">
                <span className="eyebrow eyebrow--sm">PREMIUM COLLECTION</span>
                <h2>{sp.name}</h2>
                <p>{sp.category}<br />Stainless steel</p>
                <strong className="hero3__price">{sp.price.toLocaleString()} Birr</strong>
                <Link to={`/product/${sp.id}`} className="link-arrow">Shop Now <Arrow /></Link>
              </div>
              <img key={sp.id} className="hero3__card-img" src={photo(sp.image.replace('/photos/', ''))} alt={sp.name} />
              <div className="hero3__dots">
                {spot.map((s, i) => (
                  <button key={s.id} className={i === slide ? 'is-active' : ''} onClick={() => { setSlide(i); clearInterval(timer.current); }} aria-label={`Show ${s.name}`} />
                ))}
              </div>
            </aside>
          )}
        </section>

        {/* ── BENTO ────────────────────────────── */}
        <section className="bento">
          <article className="bento__sig card">
            <div className="bento__sig-top">
              <div>
                <span className="eyebrow eyebrow--sm">SIGNATURE COLLECTION</span>
                <h3>Discover Our Signature <em>Jewellery Sets</em></h3>
              </div>
              <div className="bento__circles" aria-hidden="true">
                {SIG_IMGS.map(f => <img key={f} src={photo(f)} alt="" />)}
              </div>
            </div>
            <p>Matching necklaces, earrings and rings for every occasion.</p>
            <Link to="/shop/sets" className="link-arrow">Learn More <Arrow /></Link>
          </article>

          {newP && (
            <article className="bento__new card">
              <div className="bento__new-copy">
                <span className="bento__chip">NEW ARRIVAL</span>
                <h3>{newP.name.split(' ').slice(0, -1).join(' ') || newP.name}<br /><em>{newP.name.split(' ').slice(-1)}</em></h3>
                <p>Classic colour,<br />modern shine.</p>
                <strong className="hero3__price">{newP.price.toLocaleString()} Birr</strong>
                <Link to={`/product/${newP.id}`} className="link-arrow">Discover More <Arrow /></Link>
              </div>
              <img className="bento__new-img" src={photo(newP.image.replace('/photos/', ''))} alt={newP.name} loading="lazy" />
            </article>
          )}

          {stmt && (
            <article className="bento__alt card">
              <div className="bento__alt-copy">
                <span className="eyebrow eyebrow--sm">STATEMENT EDITION</span>
                <h3>{stmt.name}</h3>
                <p>Make every<br />moment shine.</p>
                <Link to={`/product/${stmt.id}`} className="link-arrow">View Piece <Arrow /></Link>
              </div>
              <img className="bento__alt-img" src={photo(stmt.image.replace('/photos/', ''))} alt={stmt.name} loading="lazy" />
            </article>
          )}
        </section>

        {/* ── FEATURES ─────────────────────────── */}
        <section className="feat" aria-label="Why Mercy">
          {FEATURES.map(f => (
            <div key={f.t} className="feat__item">
              <span className="feat__icon">{f.icon}</span>
              <div><strong>{f.t}</strong><span>{f.s}</span></div>
            </div>
          ))}
        </section>

        {/* ── FEATURED GRID ────────────────────── */}
        {featured.length > 0 && (
          <section className="fgrid">
            <div className="fgrid__head">
              <div>
                <span className="eyebrow">HAND-PICKED</span>
                <h2 className="section-title">Our <em>Favourites</em></h2>
              </div>
              <Link to="/shop" className="link-arrow">View All <Arrow /></Link>
            </div>
            <div className="fgrid__items">
              {featured.slice(0, 8).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
