import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaUser, FaSearch } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { getCartItemCount } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-text">Your Online Store</span>
        </Link>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-button">
            <FaSearch />
          </button>
        </form>

        <div className="header-actions">
          {isAuthenticated ? (
            <>
              <div className="user-menu">
                <span className="user-greeting">Hello, {user?.firstName}</span>
                <div className="user-dropdown">
                  <Link to="/" className="dropdown-item">Your Account</Link>
                  <button onClick={handleLogout} className="dropdown-item">Sign Out</button>
                </div>
              </div>
            </>
          ) : (
            <Link to="/login" className="header-link">
              <FaUser />
              <span>Sign In</span>
            </Link>
          )}

          <Link to="/cart" className="header-link cart-link">
            <FaShoppingCart />
            <span>Cart</span>
            {getCartItemCount() > 0 && (
              <span className="cart-badge">{getCartItemCount()}</span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;

