import React, { useState } from 'react';
import { useProduct } from '../contexts/ProductContext';
import { useCart } from '../contexts/CartContext';
import { Link } from 'react-router-dom';
import Hero from './Hero';
import AboutSection from './AboutSection';
import ProductList from './ProductList';
import Footer from './Footer';
import './Home.css';

function Home() {
  const [showAllProducts, setShowAllProducts] = useState(false);
  const { allProducts, loading } = useProduct();
  const { addToCart } = useCart();

  const handleExploreClick = () => {
    setShowAllProducts(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setShowAllProducts(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Pick 3 featured products
  const featuredProducts = allProducts.slice(0, 3);

  // SHOP VIEW — clean products page
  if (showAllProducts) {
    return (
      <div className="shop-page fade-in">
        <div className="shop-topbar">
          <button className="back-home-btn" onClick={handleBackToHome}>
            ← Back to Home
          </button>
          <h2 className="shop-heading">Our Collection</h2>
          <p className="shop-subtitle">Browse all our premium jewellery pieces</p>
        </div>
        <ProductList />
        <Footer />
      </div>
    );
  }

  // HOME VIEW — landing page
  return (
    <div className="home-page">
      <Hero onExploreClick={handleExploreClick} />

      {/* Featured Products */}
      {!loading && featuredProducts.length > 0 && (
        <section className="featured-section">
          <div className="featured-header">
            <span className="featured-label">BESTSELLERS</span>
            <h2 className="featured-title">Featured Collection</h2>
            <p className="featured-subtitle">
              Handpicked pieces loved by our customers
            </p>
          </div>
          <div className="featured-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} className="featured-card">
                <div className="featured-image-wrap">
                  <img src={product.imageUrl} alt={product.name} className="featured-img" />
                  <div className="featured-overlay">
                    <button
                      className="featured-quick-add"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
                <div className="featured-info">
                  <h3 className="featured-name">
                    <Link to={`/product/${product.id}`}>{product.name}</Link>
                  </h3>
                  <p className="featured-desc">{product.description}</p>
                  <span className="featured-price">{product.price.toFixed(2)} Birr</span>
                </div>
              </div>
            ))}
          </div>
          <div className="featured-cta-wrap">
            <button className="featured-cta" onClick={handleExploreClick}>
              View All Products →
            </button>
          </div>
        </section>
      )}

      <AboutSection />
      <Footer />
    </div>
  );
}

export default Home;