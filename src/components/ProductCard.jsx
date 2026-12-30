import React from "react";
import { Link } from "react-router-dom";

import {
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";

import { useShop } from "../context/ShopContext";

import "./ProductCard.css";

const ProductCard = ({ product }) => {

  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useShop();

  const liked = isInWishlist(product.id);

  // Add Product To Cart
  const handleAddToCart = (e) => {

    e.preventDefault();
    e.stopPropagation();

    addToCart(product, 1);

  };

  // Wishlist
  const handleWishlist = (e) => {

    e.preventDefault();
    e.stopPropagation();

    toggleWishlist(product);

  };

  return (
    <div className="product-card">

      {/* Product Image */}

      <div className="product-image">

        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
          />
        </Link>

        <span className="product-badge">
          {product.badge}
        </span>

        {/* Wishlist */}

        <button
          type="button"
          className={`wishlist-btn ${liked ? "liked" : ""}`}
          onClick={handleWishlist}
          aria-label="Add to wishlist"
        >
          <Heart
            size={19}
            fill={liked ? "currentColor" : "none"}
          />
        </button>

      </div>

      {/* Product Information */}

      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <Link
          to={`/product/${product.id}`}
          className="product-name"
        >
          {product.name}
        </Link>

        {/* Rating */}

        <div className="product-rating">

          <Star
            size={15}
            fill="#ffb800"
            color="#ffb800"
          />

          <span>{product.rating}</span>

          <small>
            ({product.reviews} reviews)
          </small>

        </div>

        {/* Price */}

        <div className="product-price">

          <strong>
            ₹{Number(product.price).toLocaleString("en-IN")}
          </strong>

          <del>
            ₹{Number(product.oldPrice).toLocaleString("en-IN")}
          </del>

        </div>

        {/* Add To Cart */}

        <button
          type="button"
          className="add-cart-btn"
          onClick={handleAddToCart}
        >
          <ShoppingCart size={17} />
          Add To Cart
        </button>

      </div>

    </div>
  );

};

export default ProductCard;