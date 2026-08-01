import React, { createContext, useContext, useState, useEffect } from 'react';
import * as api from '../api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setLoading(true);
      api.getCart().then(setItems).catch(console.error).finally(() => setLoading(false));
    } else {
      setItems([]);
    }
  }, [user]);

  async function addToCart(productId, quantity = 1) {
    if (!user) return;
    const updated = await api.addToCart(productId, quantity);
    setItems(updated);
  }

  async function updateItem(productId, quantity) {
    const updated = await api.updateCartItem(productId, quantity);
    setItems(updated);
  }

  async function removeItem(productId) {
    const updated = await api.removeFromCart(productId);
    setItems(updated);
  }

  async function clearCart() {
    const updated = await api.clearCart();
    setItems(updated);
  }

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + (i.product?.price || 0) * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, loading, addToCart, updateItem, removeItem, clearCart, totalItems, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
