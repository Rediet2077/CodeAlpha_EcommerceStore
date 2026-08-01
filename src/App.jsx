import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { WishlistProvider } from './contexts/WishlistContext';

import Header from './components/Header';
import Footer from './components/Footer';

import Home        from './pages/Home';
import Shop        from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart        from './pages/Cart';
import Checkout    from './pages/Checkout';
import Categories  from './pages/Categories';
import Wishlist    from './pages/Wishlist';
import Orders      from './pages/Orders';
import Login       from './pages/Login';
import Register    from './pages/Register';
import About       from './pages/About';
import Contact     from './pages/Contact';
import Search      from './pages/Search';
import FAQ         from './pages/FAQ';
import NotFound    from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <Header />
            <main>
              <Routes>
                <Route path="/"               element={<Home />} />
                <Route path="/shop"           element={<Shop />} />
                <Route path="/shop/:category" element={<Shop />} />
                <Route path="/product/:id"    element={<ProductDetail />} />
                <Route path="/cart"           element={<Cart />} />
                <Route path="/checkout"       element={<Checkout />} />
                <Route path="/categories"     element={<Categories />} />
                <Route path="/wishlist"       element={<Wishlist />} />
                <Route path="/orders"         element={<Orders />} />
                <Route path="/login"          element={<Login />} />
                <Route path="/register"       element={<Register />} />
                <Route path="/about"          element={<About />} />
                <Route path="/contact"        element={<Contact />} />
                <Route path="/search"         element={<Search />} />
                <Route path="/faq"            element={<FAQ />} />
                <Route path="*"               element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
