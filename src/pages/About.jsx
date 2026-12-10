import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const VALUES = [
  {
    title: 'Premium Quality',
    desc: 'Only the finest stainless steel. Every piece is built to last and retain its shine for years.',
    svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  },
  {
    title: 'Ethically Sourced',
    desc: 'We work only with suppliers who uphold responsible, eco-conscious production standards.',
    svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  },
  {
    title: 'Customer First',
    desc: 'Your satisfaction drives everything we do. We stand behind every single item we sell.',
    svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  },
  {
    title: 'Artisan Craftsmanship',
    desc: 'Each piece is handcrafted in Addis Ababa with meticulous attention to detail.',
    svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>,
  },
];

const TEAM = [
  { name: 'Mihret A.',  role: 'Founder & Designer',     photo: `${API}/photos/photo_2@05-12-2023_10-20-44.jpg` },
  { name: 'Selam T.',   role: 'Head of Quality Control', photo: `${API}/photos/photo_3@05-12-2023_10-21-22.jpg` },
  { name: 'Hiwot B.',   role: 'Customer Relations',      photo: `${API}/photos/photo_7@06-12-2023_15-35-03.jpg` },
];

export default function About() {
  return (
    <div className="about-page">
      <div className="page-header">
        <div className="container">
          <h1>About Mercy</h1>
          <p>Handcrafted jewellery from the heart of Addis Ababa</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link><span>/</span><span>About Us</span>
          </div>
        </div>
      </div>

      {/* ── Story ── */}
      <section className="about-story">
        <div className="container about-story__grid">
          <div className="about-story__img">
            <img
              src={`${API}/photos/photo_192@21-12-2023_13-55-20.jpg`}
              alt="Mercy Jewellery"
              onError={e => { e.target.src = `https://placehold.co/560x640/0a0a0f/d4a843?text=Mercy`; }}
            />
            <div className="about-story__badge">
              <strong>Est. 2023</strong>
              <span>Addis Ababa</span>
            </div>
          </div>
          <div className="about-story__body">
            <span className="about-eye">Our Story</span>
            <h2>Jewellery That<br /><em>Speaks to the Soul</em></h2>
            <p>At Mercy, we believe every person deserves to wear something beautiful. Founded with a deep passion for handcrafted excellence, we offer an exclusive range of stainless steel jewellery that blends timeless elegance with modern design.</p>
            <p>Every piece is carefully crafted to ensure the highest quality — hypoallergenic, tarnish-resistant, and built to last a lifetime. From simple studs to statement necklaces, Mercy has something for everyone.</p>
            <div className="about-stats">
              <div className="about-stat"><strong>400+</strong><span>Pieces</span></div>
              <div className="about-stat"><strong>6</strong><span>Collections</span></div>
              <div className="about-stat"><strong>100%</strong><span>Stainless Steel</span></div>
              <div className="about-stat"><strong>2023</strong><span>Established</span></div>
            </div>
            <Link to="/shop" className="btn btn-primary">Shop Collection</Link>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="about-values">
        <div className="container">
          <div className="about-sec-head">
            <span className="about-eye">What We Stand For</span>
            <h2>Our Values</h2>
            <div className="gold-line" style={{ margin: '0.75rem auto 0' }} />
          </div>
          <div className="about-values__grid">
            {VALUES.map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-card__icon">{v.svg}</div>
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="about-team">
        <div className="container">
          <div className="about-sec-head">
            <span className="about-eye">The People Behind Mercy</span>
            <h2>Meet the Team</h2>
            <div className="gold-line" style={{ margin: '0.75rem auto 0' }} />
          </div>
          <div className="about-team__grid">
            {TEAM.map((m, i) => (
              <div key={i} className="team-card">
                <div className="team-card__img">
                  <img src={m.photo} alt={m.name} onError={e => { e.target.src = `https://placehold.co/280x320/121218/d4a843?text=${m.name[0]}`; }} />
                </div>
                <div className="team-card__body">
                  <h4>{m.name}</h4>
                  <span>{m.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta">
        <div className="container about-cta__inner">
          <h2>Ready to Find Your Perfect Piece?</h2>
          <p>Browse our full collection of premium stainless jewellery, crafted with love in Addis Ababa.</p>
          <div className="about-cta__btns">
            <Link to="/shop" className="btn btn-primary btn-lg">Shop Now</Link>
            <Link to="/contact" className="btn btn-ghost btn-lg">Get in Touch</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
