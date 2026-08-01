import { imgUrl } from '../utils/imageUrl';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import * as api from '../api';
import './Orders.css';

const STATUS_COLOR = {
  Pending:   '#f39c12',
  Shipped:   '#2980b9',
  Delivered: '#27ae60',
  Cancelled: '#e74c3c',
};

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (user) {
      api.getOrders().then(setOrders).catch(console.error).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [user]);

  if (!user) return (
    <div className="container" style={{ padding: '5rem 1rem', textAlign: 'center' }}>
      <h2>Please sign in to view your orders</h2>
      <Link to="/login" className="btn btn-primary" style={{ marginTop: '1rem' }}>Sign In</Link>
    </div>
  );

  return (
    <div className="orders-page">
      <div className="page-header">
        <div className="container">
          <h1>My Orders</h1>
          <div className="breadcrumb" style={{ justifyContent: 'center' }}>
            <Link to="/">Home</Link><span>/</span><span>My Orders</span>
          </div>
        </div>
      </div>

      <div className="container">
        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>📦</div>
            <h2>No orders yet</h2>
            <p style={{ color: 'var(--gray)', margin: '1rem 0 2rem' }}>Your order history will appear here</p>
            <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="orders-list">
            <div className="orders-header">
              <span>Order ID</span>
              <span>Date</span>
              <span>Total</span>
              <span>Status</span>
              <span></span>
            </div>
            {orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-row">
                  <span className="order-id">{order.id}</span>
                  <span>{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  <span><strong>{order.total.toLocaleString()} Birr</strong></span>
                  <span>
                    <span className="order-status" style={{ background: STATUS_COLOR[order.status] + '22', color: STATUS_COLOR[order.status] }}>
                      {order.status}
                    </span>
                  </span>
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                  >
                    {expanded === order.id ? 'Hide' : 'View Details'}
                  </button>
                </div>

                {expanded === order.id && (
                  <div className="order-detail">
                    <h4>Items Ordered</h4>
                    <div className="order-items">
                      {order.items.map((item, i) => {
                        const p = item.product;
                        return (
                          <div key={i} className="order-item">
                            {p && <img src={imgUrl(p.image)} alt={p?.name} onError={e => { e.target.src = 'https://via.placeholder.com/50x50/f0ebe0/c9a84c?text=J'; }} />}
                            <div>
                              <p>{p?.name || 'Item'}</p>
                              <span>Qty: {item.quantity} × {p?.price?.toLocaleString()} Birr</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="order-summary">
                      <div><span>Shipping to:</span><span>{order.billing?.address}, {order.billing?.city}</span></div>
                      <div><span>Payment:</span><span>{order.payment}</span></div>
                      <div><span>Subtotal:</span><span>{order.subtotal?.toLocaleString()} Birr</span></div>
                      <div><span>Shipping:</span><span>{order.shipping === 0 ? 'Free' : `${order.shipping} Birr`}</span></div>
                      <div className="total"><span>Total:</span><span>{order.total?.toLocaleString()} Birr</span></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
