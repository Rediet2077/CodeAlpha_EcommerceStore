import React from 'react';
import './AboutSection.css';

function AboutSection() {
    const features = [
        {
            icon: '💎',
            title: 'Premium Materials',
            desc: 'Crafted from premium stainless steel — tarnish-free, hypoallergenic, and built to last a lifetime.'
        },
        {
            icon: '✨',
            title: 'Handcrafted Design',
            desc: 'Each piece is carefully designed by skilled artisans to blend modern trends with timeless elegance.'
        },
        {
            icon: '🚚',
            title: 'Fast Delivery',
            desc: 'Get your jewelry delivered right to your door across Ethiopia. Secure packaging guaranteed.'
        }
    ];

    return (
        <section className="about-section">
            <div className="about-header">
                <span className="about-label">WHY MERCY JEWELLERY</span>
                <h2 className="about-heading">Elegance You Can Trust</h2>
                <p className="about-subtext">
                    We believe luxury should be accessible. Our collection blends
                    craftsmanship with affordability.
                </p>
            </div>

            <div className="about-features">
                {features.map((f, i) => (
                    <div className="about-feature-card" key={i}>
                        <div className="feature-icon">{f.icon}</div>
                        <h3>{f.title}</h3>
                        <p>{f.desc}</p>
                    </div>
                ))}
            </div>

            <div className="about-banner">
                <div className="about-banner-content">
                    <h3>Our Promise</h3>
                    <p>
                        From Addis Ababa to your hands — every Mercy piece tells a story of
                        Ethiopian craftsmanship and global style. We stand behind every
                        product with a quality guarantee.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default AboutSection;
