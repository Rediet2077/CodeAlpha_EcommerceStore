import { imgUrl } from '../utils/imageUrl';
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import './Cart.css';

export default function Cart() {
  const { items, updateItem, removeItem, subtotal, loading } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return (
    <div className="cart-page container">
      <div className="cart-empty">
        <div className="cart-empty__icon">🛒</div>
        <h2>Please sign in to view your cart</h2>
        <Link to="/login" className="btn btn-primary">Sign In</Link>
      </div>
    </div>
  );

  if (loading) return <div className="loading-wrap"><div className="spinner" /></div>;

  const shipping = subtotal > 1000 ? 0 : 100;
  const total    = subtotal + shipping;

  if (items.length === 0) return (
    <div className="cart-page container">
      <div className="cart-empty">
        <div className="cart-empty__icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add some beautiful jewellery to your cart!</p>
        <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
      </div>
    </div>
  );

  return (
    <div className="cart-page">
      <div className="page-header">
        <div className="container">
          <h1>Your Cart</h1>
          <div className="breadcrumb" style={{ justifyContent: 'center' }}>
            <Link to="/">Home</Link><span>/</span><span>Cart</span>
          </div>
        </div>
      </div>

      <div className="container cart-layout">
        {/* Table */}
        <div className="cart-table-wrap">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => {
                const p = item.product;
                if (!p) return null;
                const imgSrc = imgUrl(p.image);
                return (
                  <tr key={item.productId}>
                    <td className="cart-product">
                      <img
                        src={imgSrc}
                        alt={p.name}
                        onError={e => { e.target.src = `https://via.placeholder.com/80x80/f0ebe0/c9a84c?text=J`; }}
                      />
                      <div>
                        <Link to={`/product/${p.id}`}>{p.name}</Link>
                        <span>{p.category}</span>
                      </div>
                    </td>
                    <td>{p.price.toLocaleString()} Birr</td>
                    <td>
                      <div className="cart-qty">
                        <button onClick={() => updateItem(item.productId, item.quantity - 1)}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateItem(item.productId, item.quantity + 1)}>+</button>
                      </div>
                    </td>
                    <td><strong>{(p.price * item.quantity).toLocaleString()} Birr</strong></td>
                    <td>
                      <button className="cart-remove" onClick={() => removeItem(item.productId)}>✕</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="cart-actions">
            <Link to="/shop" className="btn btn-outline">← Continue Shopping</Link>
          </div>
        </div>

        {/* Summary */}
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="cart-summary__row">
            <span>Subtotal</span>
            <span>{subtotal.toLocaleString()} Birr</span>
          </div>
          <div className="cart-summary__row">
            <span>Shipping</span>
            <span>{shipping === 0 ? <span className="free">Free</span> : `${shipping} Birr`}</span>
          </div>
          <hr className="divider" />
          <div className="cart-summary__row total">
            <span>Total</span>
            <span>{total.toLocaleString()} Birr</span>
          </div>
          {subtotal < 1000 && (
            <p className="cart-free-ship">Add {(1000 - subtotal).toLocaleString()} Birr more for free shipping!</p>
          )}
          <button
            className="btn btn-primary btn-full"
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout →
          </button>
        </div>
      </div>
    </div>
  );
}
