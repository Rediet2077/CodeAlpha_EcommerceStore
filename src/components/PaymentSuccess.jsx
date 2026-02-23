import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './Checkout.css';

const API_URLS = [
    'http://localhost/react-ecommerce-store/backend/public/api',
    'http://localhost:8000/api'
];

function PaymentSuccess() {
    const [searchParams] = useSearchParams();
    const { clearCart } = useCart();
    const [status, setStatus] = useState('verifying'); // verifying, success, failed
    const [order, setOrder] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const txRef = searchParams.get('tx_ref');

        if (!txRef) {
            setStatus('failed');
            setError('No transaction reference found.');
            return;
        }

        const verifyPayment = async () => {
            for (const baseUrl of API_URLS) {
                try {
                    const response = await fetch(`${baseUrl}/chapa/verify?tx_ref=${txRef}`, {
                        headers: { 'Accept': 'application/json' },
                    });
                    const data = await response.json();

                    if (response.ok && data.order) {
                        setOrder(data.order);
                        setStatus('success');
                        // Clear cart and pending order
                        clearCart();
                        localStorage.removeItem('pendingOrder');
                        return;
                    } else {
                        setError(data.message || 'Verification failed');
                        setStatus('failed');
                        return;
                    }
                } catch (err) {
                    console.warn(`Verify failed at ${baseUrl}:`, err);
                }
            }
            setStatus('failed');
            setError('Could not verify payment. Please contact support.');
        };

        verifyPayment();
    }, [searchParams, clearCart]);

    if (status === 'verifying') {
        return (
            <div className="checkout-success">
                <div className="payment-verifying">
                    <div className="spinner"></div>
                    <h2>Verifying Payment...</h2>
                    <p>Please wait while we confirm your payment.</p>
                </div>
            </div>
        );
    }

    if (status === 'success') {
        return (
            <div className="checkout-success">
                <div className="success-icon">✅</div>
                <h2>Payment Successful!</h2>
                <p>Thank you for your purchase. Your order has been confirmed.</p>
                {order && (
                    <div className="order-details-summary">
                        <p><strong>Order ID:</strong> #{order.id}</p>
                        <p><strong>Amount:</strong> ETB {parseFloat(order.total_amount).toFixed(2)}</p>
                        <p><strong>Status:</strong> <span className="status-paid">Paid</span></p>
                        {order.tx_ref && <p><strong>Reference:</strong> {order.tx_ref}</p>}
                    </div>
                )}
                <Link to="/" className="continue-shopping">Continue Shopping</Link>
            </div>
        );
    }

    return (
        <div className="checkout-success">
            <div className="fail-icon">❌</div>
            <h2>Payment Failed</h2>
            <p>{error || 'Something went wrong with your payment.'}</p>
            <div className="payment-fail-actions">
                <Link to="/checkout" className="continue-shopping">Try Again</Link>
                <Link to="/" className="continue-shopping secondary">Back to Shop</Link>
            </div>
        </div>
    );
}

export default PaymentSuccess;
