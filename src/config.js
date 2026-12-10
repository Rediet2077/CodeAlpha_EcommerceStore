// Backend origin. Override with REACT_APP_API_URL; production builds default to the Render backend.
export const API_ORIGIN =
  process.env.REACT_APP_API_URL ||
  (process.env.NODE_ENV === 'production'
    ? 'https://codealpha-ecommercestore-dt70.onrender.com'
    : 'http://localhost:5000');
