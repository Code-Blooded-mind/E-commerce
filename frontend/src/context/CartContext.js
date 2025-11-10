import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      // Load cart from localStorage for non-authenticated users
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        const cartData = JSON.parse(savedCart);
        // Ensure all items have _id for compatibility
        cartData.items = cartData.items.map((item, index) => ({
          ...item,
          _id: item._id || `temp_${Date.now()}_${index}`
        }));
        setCart(cartData);
      }
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/cart');
      setCart(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      if (isAuthenticated) {
        const response = await axios.post('/api/cart', {
          productId,
          quantity
        });
        setCart(response.data);
      } else {
        // For non-authenticated users, use localStorage
        const response = await axios.get(`/api/products/${productId}`);
        const product = response.data;
        
        const updatedCart = { ...cart };
        const existingItem = updatedCart.items.find(
          item => item.product._id === productId
        );

        if (existingItem) {
          existingItem.quantity += quantity;
        } else {
          updatedCart.items.push({
            _id: `temp_${Date.now()}_${Math.random()}`,
            product,
            quantity,
            price: product.price
          });
        }

        updatedCart.totalPrice = updatedCart.items.reduce((total, item) => {
          return total + (item.price * item.quantity);
        }, 0);

        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
      }
      return { success: true };
    } catch (error) {
      console.error('Error adding to cart:', error);
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to add to cart'
      };
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    try {
      if (isAuthenticated) {
        const response = await axios.put(`/api/cart/${itemId}`, { quantity });
        setCart(response.data);
      } else {
        const updatedCart = { ...cart };
        const item = updatedCart.items.find(item => item._id === itemId);
        
        if (item) {
          item.quantity = quantity;
          updatedCart.totalPrice = updatedCart.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
          }, 0);
          setCart(updatedCart);
          localStorage.setItem('cart', JSON.stringify(updatedCart));
        }
      }
      return { success: true };
    } catch (error) {
      console.error('Error updating cart:', error);
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to update cart'
      };
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      if (isAuthenticated) {
        const response = await axios.delete(`/api/cart/${itemId}`);
        setCart(response.data);
      } else {
        const updatedCart = {
          ...cart,
          items: cart.items.filter(item => item._id !== itemId)
        };
        updatedCart.totalPrice = updatedCart.items.reduce((total, item) => {
          return total + (item.price * item.quantity);
        }, 0);
        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
      }
      return { success: true };
    } catch (error) {
      console.error('Error removing from cart:', error);
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to remove from cart'
      };
    }
  };

  const clearCart = async () => {
    try {
      if (isAuthenticated) {
        await axios.delete('/api/cart');
        setCart({ items: [], totalPrice: 0 });
      } else {
        setCart({ items: [], totalPrice: 0 });
        localStorage.removeItem('cart');
      }
      return { success: true };
    } catch (error) {
      console.error('Error clearing cart:', error);
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to clear cart'
      };
    }
  };

  const getCartItemCount = () => {
    return cart.items.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    cart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    getCartItemCount,
    loading,
    fetchCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

