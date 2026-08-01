import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <div className="page-header">
        <div className="container">
          <h1>About Mercy</h1>
          <div className="breadcrumb" style={{ justifyContent: 'center' }}>
            <Link to="/">Home</Link><span>/</span><span>About Us</span>
          </div>
        </div>
      </div>

      <section className="about-hero container">
        <div className="about-hero__text">
          <p className="hero__eyebrow">Our Story</p>
          <h2>About Mercy</h2>
          <p>
            At Mercy, we create jewellery that speaks to the soul. Founded with a passion for
            handcrafted excellence, we offer an exclusive range of stainless steel jewellery that
            combines timeless elegance with modern design.
          </p>
          <p>
            Every piece in our collection is carefully crafted to ensure the highest quality —
            hypoallergenic, tarnish-resistant, and built to last a lifetime.
          </p>
          <div className="about-stats">
            <div><strong>500+</strong><span>Products</span></div>
            <div><strong>10K+</strong><span>Customers</span></div>
            <div><strong>5★</strong><span>Rating</span></div>
          </div>
        </div>
        <div className="about-hero__image">
          <img src="https://via.placeholder.com/500x600/f0ebe0/c9a84c?text=Luxora+Jewellery" alt="About Luxora" />
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <div className="section-title">
            <h2>Our Values</h2>
            <div className="gold-line" />
          </div>
          <div className="about-values__grid">
            {[
              { icon: '💎', title: 'Premium Quality', desc: 'We use only the finest stainless steel, ensuring every piece is built to last.' },
              { icon: '♻️', title: 'Sustainability',  desc: 'Our production processes are designed with the environment in mind.' },
              { icon: '🤝', title: 'Customer Focus',  desc: 'Your satisfaction is our top priority. We stand behind every item we sell.' },
              { icon: '✨', title: 'Artisan Craft',   desc: 'Each piece is handcrafted with meticulous attention to detail.' },
            ].map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-card__icon">{v.icon}</div>
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team container">
        <div className="section-title">
          <h2>Quality Diamonds</h2>
          <p className="subtitle">Our diamonds are ethically sourced and certified</p>
          <div className="gold-line" />
        </div>
        <div className="about-team__grid">
          {[
            { name: 'Customer Satisfaction', desc: 'Our commitment is to ensure every customer is delighted with their purchase.' },
            { name: 'Certified Materials',   desc: 'All materials are certified and tested for quality assurance.' },
            { name: 'Expert Craftsmanship',  desc: 'Skilled artisans bring years of expertise to every piece.' },
          ].map((t, i) => (
            <div key={i} className="team-card">
              <div className="team-card__img" />
              <h4>{t.name}</h4>
              <p>{t.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
