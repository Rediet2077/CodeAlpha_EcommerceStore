import React from 'react';
import './Hero.css';

function Hero({ onExploreClick }) {
    return (
        <section className="hero-section">
            <div className="hero-bg-overlay"></div>
            <div className="hero-inner">
                <span className="hero-tagline">✦ HANDCRAFTED ELEGANCE ✦</span>
                <h1 className="hero-heading">
                    Discover Timeless<br /><span className="hero-highlight">Jewellery</span>
                </h1>
                <p className="hero-desc">
                    Explore our curated collection of premium stainless steel jewellery —
                    designed to make every moment unforgettable.
                </p>
                <button className="hero-cta" onClick={onExploreClick}>
                    Shop Collection
                    <span className="hero-cta-arrow">→</span>
                </button>
            </div>
        </section>
    );
}

export default Hero;
