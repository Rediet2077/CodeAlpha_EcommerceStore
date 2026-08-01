import React, { createContext, useContext, useState, useEffect } from 'react';
import * as api from '../api';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (user) {
      api.getWishlist().then(setItems).catch(console.error);
    } else {
      setItems([]);
    }
  }, [user]);

  async function addToWishlist(productId) {
    if (!user) return;
    const updated = await api.addToWishlist(productId);
    setItems(updated);
  }

  async function removeFromWishlist(productId) {
    const updated = await api.removeFromWishlist(productId);
    setItems(updated);
  }

  function isWishlisted(productId) {
    return items.some(p => p.id === productId);
  }

  return (
    <WishlistContext.Provider value={{ items, addToWishlist, removeFromWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
