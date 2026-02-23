import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './ProductInteractionModal.css';

const ProductInteractionModal = ({ product, onClose }) => {
    const navigate = useNavigate();
    const { addToCart } = useCart();

    if (!product) return null;

    const handleAddToCart = (e) => {
        e.stopPropagation();
        addToCart(product);
    };

    const handleViewDetails = (e) => {
        e.stopPropagation();
        navigate(`/product/${product.id}`);
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>×</button>

                <div className="modal-body">
                    <div className="modal-image-container">
                        <img src={product.imageUrl} alt={product.name} className="modal-image" />
                    </div>

                    <div className="modal-info">
                        <h2 className="modal-title">{product.name}</h2>
                        <p className="modal-price">{product.price.toFixed(2)} Birr</p>

                        <div className="modal-description">
                            <p>{product.description || "No description available."}</p>
                        </div>

                        <div className="modal-actions">
                            <button onClick={handleAddToCart} className="btn-add-cart-modal">
                                Add to Cart
                            </button>
                            <button onClick={handleViewDetails} className="btn-view-details">
                                View Full Details
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductInteractionModal;
