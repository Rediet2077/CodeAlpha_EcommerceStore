import React from 'react';
import ProductCard from './ProductCard';
import { useProduct } from '../contexts/ProductContext';
import ProductInteractionModal from './ProductInteractionModal';
import './ProductList.css';

function ProductList() {
  const { products, loading } = useProduct();
  const [selectedProduct, setSelectedProduct] = React.useState(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  if (loading) {
    return <div className="loading-text">Loading beautiful jewelry...</div>;
  }

  return (
    <div className="product-list-container">
      <h2 className="section-title">Our Latest Collection</h2>
      <div className="product-grid">
        {products.map((product, index) => (
          <div key={product.id} className="slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <ProductCard
              product={product}
              onProductClick={handleProductClick}
            />
          </div>
        ))}
        {products.length === 0 && (
          <div className="no-products">
            <p>No products found matching your search.</p>
          </div>
        )}
      </div>
      {isModalOpen && (
        <ProductInteractionModal
          product={selectedProduct}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default ProductList;