const BASE = process.env.REACT_APP_API_URL
  ? `${process.env.REACT_APP_API_URL}/api`
  : 'http://localhost:5000/api';

const TOKEN_KEY = 'mercy_token';

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function authHeaders() {
  const t = getToken();
  return t ? { Authorization: `Bearer ${t}` } : {};
}

async function request(url, options = {}) {
  const res = await fetch(`${BASE}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
      ...(options.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

// ── Auth ─────────────────────────────────────────────────
export const login = (email, password) =>
  request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });

export const register = (name, email, password) =>
  request('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) });

export const getMe = () => request('/auth/me');

// ── Products ──────────────────────────────────────────────
export const getProducts = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/products?${qs}`);
};

export const getFeaturedProducts = () => request('/products/featured');
export const getProduct = id => request(`/products/${id}`);

// ── Categories ────────────────────────────────────────────
export const getCategories = () => request('/categories');

// ── Cart ──────────────────────────────────────────────────
export const getCart          = ()                    => request('/cart');
export const addToCart        = (productId, qty = 1) =>
  request('/cart', { method: 'POST', body: JSON.stringify({ productId, quantity: qty }) });
export const updateCartItem   = (productId, quantity) =>
  request(`/cart/${productId}`, { method: 'PUT', body: JSON.stringify({ quantity }) });
export const removeFromCart   = productId => request(`/cart/${productId}`, { method: 'DELETE' });
export const clearCart        = ()        => request('/cart', { method: 'DELETE' });

// ── Wishlist ──────────────────────────────────────────────
export const getWishlist         = ()          => request('/wishlist');
export const addToWishlist       = productId  => request(`/wishlist/${productId}`, { method: 'POST' });
export const removeFromWishlist  = productId  => request(`/wishlist/${productId}`, { method: 'DELETE' });

// ── Orders ────────────────────────────────────────────────
export const getOrders   = ()    => request('/orders');
export const createOrder = body  => request('/orders', { method: 'POST', body: JSON.stringify(body) });
export const getOrder    = id    => request(`/orders/${id}`);
