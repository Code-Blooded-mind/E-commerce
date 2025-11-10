import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import './Cart.css';

const Cart = () => {
  const { cart, updateCartItem, removeFromCart, clearCart, loading } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated && cart.items.length === 0) {
      const savedCart = localStorage.getItem('cart');
      if (!savedCart || JSON.parse(savedCart).items.length === 0) {
        // Redirect to home if cart is empty and user is not authenticated
      }
    }
  }, [isAuthenticated, cart]);

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) {
      await removeFromCart(itemId);
    } else {
      await updateCartItem(itemId, newQuantity);
    }
  };

  const handleRemoveItem = async (itemId) => {
    if (window.confirm('Are you sure you want to remove this item?')) {
      await removeFromCart(itemId);
    }
  };

  if (loading) {
    return (
      <div className="cart">
        <div className="container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="container">
        <h1 className="cart-title">Shopping Cart</h1>

        {cart.items.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty</p>
            <Link to="/" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              {cart.items.map((item) => {
                const product = item.product;
                return (
                  <div key={item._id} className="cart-item">
                    <Link to={`/product/${product._id}`} className="cart-item-image">
                      <img src={product.image} alt={product.name} />
                    </Link>

                    <div className="cart-item-info">
                      <Link to={`/product/${product._id}`} className="cart-item-name">
                        {product.name}
                      </Link>
                      {product.brand && (
                        <p className="cart-item-brand">Brand: {product.brand}</p>
                      )}
                      <p className="cart-item-price">${product.price.toFixed(2)}</p>
                    </div>

                    <div className="cart-item-quantity">
                      <button
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                      >
                        <FaMinus />
                      </button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                        disabled={item.quantity >= product.stock}
                      >
                        <FaPlus />
                      </button>
                    </div>

                    <div className="cart-item-total">
                      <p>${(item.price * item.quantity).toFixed(2)}</p>
                    </div>

                    <button
                      className="cart-item-remove"
                      onClick={() => handleRemoveItem(item._id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                );
              })}

              <div className="cart-actions">
                <button className="btn btn-danger" onClick={() => {
                  if (window.confirm('Are you sure you want to clear your cart?')) {
                    clearCart();
                  }
                }}>
                  Clear Cart
                </button>
              </div>
            </div>

            <div className="cart-summary">
              <div className="summary-card">
                <h2>Order Summary</h2>
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>${cart.totalPrice.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>${cart.totalPrice.toFixed(2)}</span>
                </div>
                <button
                  className="btn btn-primary btn-block"
                  onClick={() => {
                    if (!isAuthenticated) {
                      navigate('/login');
                    } else {
                      alert('Checkout functionality would be implemented here');
                    }
                  }}
                >
                  Proceed to Checkout
                </button>
                <Link to="/" className="btn btn-outline btn-block">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;

