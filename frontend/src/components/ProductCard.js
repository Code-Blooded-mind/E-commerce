import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    await addToCart(product._id, 1);
  };

  return (
    <Link to={`/product/${product._id}`} className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        {product.brand && (
          <p className="product-brand">{product.brand}</p>
        )}
        <div className="product-rating">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={i < Math.floor(product.rating) ? 'star filled' : 'star'}
            >
              ★
            </span>
          ))}
          <span className="rating-text">({product.numReviews})</span>
        </div>
        <div className="product-price">${product.price.toFixed(2)}</div>
        {product.stock > 0 ? (
          <button
            className="btn-add-cart"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        ) : (
          <div className="out-of-stock">Out of Stock</div>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;

