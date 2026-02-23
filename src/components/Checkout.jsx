import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import './Checkout.css';

const API_URLS = [
    'http://localhost/react-ecommerce-store/backend/public/api',
    'http://localhost:8000/api'
];

async function chapaApiCall(path, token, body) {
    let lastError;
    for (const baseUrl of API_URLS) {
        try {
            const url = `${baseUrl}/${path}`;
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(body),
            });
            const data = await response.json();
            if (!response.ok) {
                // Server responded with an error — return it, don't try next URL
                return { success: false, message: data.message || data.error || 'Payment failed' };
            }
            return { success: true, data };
        } catch (error) {
            console.warn(`API call to ${baseUrl}/${path} failed:`, error);
            lastError = error;
        }
    }
    return { success: false, message: lastError?.message || 'Could not connect to server.' };
}

function Checkout() {
    const { cartItems: cart, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: user ? user.email : '',
        address: '',
        city: '',
        zip: '',
        paymentMethod: 'chapa',
        transactionId: ''
    });

    const [orderPlaced, setOrderPlaced] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePaymentMethodChange = (e) => {
        setFormData({ ...formData, paymentMethod: e.target.value, transactionId: '' });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!user) {
            alert("You must be logged in to place an order.");
            navigate('/login');
            return;
        }

        // If Chapa is selected, redirect to Chapa checkout
        if (formData.paymentMethod === 'chapa') {
            setLoading(true);

            const items = cart.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
            }));

            const result = await chapaApiCall('chapa/initialize', user.token, {
                amount: getCartTotal(),
                email: formData.email,
                first_name: formData.firstName,
                last_name: formData.lastName,
                address: formData.address,
                city: formData.city,
                items: items,
            });

            setLoading(false);

            if (result.success && result.data.checkout_url) {
                // Save cart state before redirecting (so we can clear it on success)
                localStorage.setItem('pendingOrder', JSON.stringify({
                    tx_ref: result.data.tx_ref,
                    paymentMethod: 'chapa',
                }));
                // Redirect to Chapa payment page
                window.location.href = result.data.checkout_url;
            } else {
                setError(result.message || 'Failed to initialize payment. Please try again.');
            }
            return;
        }

        // For CBE / Telebirr (manual payment) — existing flow
        const orderData = {
            user: user,
            cart: cart,
            shipping: {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                address: formData.address,
                city: formData.city,
                zip: formData.zip
            },
            payment: {
                method: formData.paymentMethod,
                transactionId: formData.transactionId,
                amount: getCartTotal()
            },
            date: new Date().toISOString()
        };

        console.log('Order placed:', orderData);
        setOrderPlaced(true);
        clearCart();
    };

    if (orderPlaced) {
        return (
            <div className="checkout-success">
                <h2>Thank you for your order!</h2>
                <p>Your order has been placed successfully.</p>
                <div className="order-details-summary">
                    <p><strong>Payment Method:</strong> {formData.paymentMethod.toUpperCase()}</p>
                    {formData.transactionId && <p><strong>Transaction ID:</strong> {formData.transactionId}</p>}
                </div>
                <Link to="/" className="continue-shopping">Continue Shopping</Link>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="empty-cart-checkout">
                <h2>Your cart is empty</h2>
                <Link to="/">Go back manually to shop</Link>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="auth-required-checkout">
                <h2>Login Required</h2>
                <p>You need to be logged in to complete your purchase.</p>
                <div className="auth-buttons">
                    <Link to="/login" state={{ from: '/checkout' }} className="auth-btn login-btn">Login</Link>
                    <Link to="/register" state={{ from: '/checkout' }} className="auth-btn register-btn">Register</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="checkout-container">
            <h2>Checkout</h2>
            <div className="checkout-content">
                <form className="checkout-form" onSubmit={handleSubmit}>
                    <h3>Shipping Information</h3>
                    <div className="form-group">
                        <input type="text" name="firstName" placeholder="First Name" required onChange={handleChange} value={formData.firstName} />
                        <input type="text" name="lastName" placeholder="Last Name" required onChange={handleChange} value={formData.lastName} />
                    </div>
                    <input type="email" name="email" placeholder="Email" required onChange={handleChange} value={formData.email} readOnly={!!user} />
                    <input type="text" name="address" placeholder="Address" required onChange={handleChange} value={formData.address} />
                    <div className="form-group">
                        <input type="text" name="city" placeholder="City" required onChange={handleChange} value={formData.city} />
                        <input type="text" name="zip" placeholder="ZIP Code" required onChange={handleChange} value={formData.zip} />
                    </div>

                    <h3>Payment Method</h3>
                    <div className="payment-methods">
                        <label className={`payment-option ${formData.paymentMethod === 'chapa' ? 'selected' : ''}`}>
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="chapa"
                                checked={formData.paymentMethod === 'chapa'}
                                onChange={handlePaymentMethodChange}
                            />
                            <span>💳 Pay with Chapa</span>
                        </label>
                        <label className={`payment-option ${formData.paymentMethod === 'cbe' ? 'selected' : ''}`}>
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="cbe"
                                checked={formData.paymentMethod === 'cbe'}
                                onChange={handlePaymentMethodChange}
                            />
                            <span>🏦 CBE (Commercial Bank of Ethiopia)</span>
                        </label>
                        <label className={`payment-option ${formData.paymentMethod === 'telebirr' ? 'selected' : ''}`}>
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="telebirr"
                                checked={formData.paymentMethod === 'telebirr'}
                                onChange={handlePaymentMethodChange}
                            />
                            <span>📱 Telebirr</span>
                        </label>
                    </div>

                    <div className="payment-details">
                        {formData.paymentMethod === 'chapa' && (
                            <div className="chapa-instructions">
                                <div className="chapa-badge">
                                    <span className="chapa-logo">CHAPA</span>
                                    <span className="chapa-secure">🔒 Secure Payment</span>
                                </div>
                                <p>You will be securely redirected to Chapa to complete your payment of <strong>ETB {getCartTotal().toFixed(2)}</strong>.</p>
                                <p className="chapa-note">Supports: CBE, Telebirr, Dashen Bank, Awash Bank, and more.</p>
                            </div>
                        )}

                        {formData.paymentMethod === 'cbe' && (
                            <div className="cbe-instructions">
                                <p>Please transfer <strong>ETB {getCartTotal().toFixed(2)}</strong> to the following CBE account:</p>
                                <div className="account-box">
                                    <p>Account Name: <strong>Luxe Jewels</strong></p>
                                    <p>Account Number: <strong>1000123456789</strong></p>
                                </div>
                                <input
                                    type="text"
                                    name="transactionId"
                                    placeholder="Enter Transaction ID"
                                    required
                                    onChange={handleChange}
                                    value={formData.transactionId}
                                />
                                <small>We will verify your payment using this ID.</small>
                            </div>
                        )}

                        {formData.paymentMethod === 'telebirr' && (
                            <div className="telebirr-instructions">
                                <p>Pay <strong>ETB {getCartTotal().toFixed(2)}</strong> via Telebirr:</p>
                                <div className="account-box">
                                    <p>Merchant ID: <strong>12345</strong></p>
                                    <p>Short Code: <strong>1234</strong></p>
                                </div>
                                <input
                                    type="text"
                                    name="transactionId"
                                    placeholder="Enter Reference Number / Transaction ID"
                                    required
                                    onChange={handleChange}
                                    value={formData.transactionId}
                                />
                            </div>
                        )}
                    </div>

                    {error && <div className="checkout-error">{error}</div>}

                    <button type="submit" className="place-order-btn" disabled={loading}>
                        {loading ? 'Processing...' : formData.paymentMethod === 'chapa' ? 'Pay with Chapa' : 'Place Order'}
                    </button>
                </form>

                <div className="order-summary">
                    <h3>Order Summary</h3>
                    {cart.map(item => (
                        <div key={item.id} className="summary-item">
                            <span>{item.name} x {item.quantity}</span>
                            <span>ETB {(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                    <div className="summary-total">
                        <strong>Total:</strong>
                        <strong>ETB {getCartTotal().toFixed(2)}</strong>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Checkout;
