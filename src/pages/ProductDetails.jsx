import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

import {
  ShoppingCart,
  Zap,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  Plus,
  Minus,
  Check,
  ArrowLeft,
  Heart,
  CheckCircle,
  X,
  MessageSquare,
  Trash2,
} from "lucide-react";

import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";

import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product?.image || "");
  const [notification, setNotification] = useState("");

  const [reviews, setReviews] = useState([]);
  const [reviewName, setReviewName] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  const storageKey = `productReviews_${id}`;

  const productImages = product
    ? [
        product.image,
        ...(Array.isArray(product.images) ? product.images : []),
      ].filter((image, index, array) =>
        image && array.indexOf(image) === index
      )
    : [];

  useEffect(() => {
    if (product) {
      setActiveImage(product.image || "");
      setQuantity(1);
    }

    try {
      const savedReviews = JSON.parse(
        localStorage.getItem(`productReviews_${id}`)
      );

      setReviews(Array.isArray(savedReviews) ? savedReviews : []);
    } catch {
      setReviews([]);
    }
  }, [id, product]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(reviews));
  }, [reviews, storageKey]);

  const showNotification = (message) => {
    setNotification(message);

    setTimeout(() => {
      setNotification("");
    }, 2500);
  };

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>This product is currently unavailable.</p>

        <Link to="/products">
          <ArrowLeft size={17} />
          Back to Products
        </Link>
      </div>
    );
  }

  const discount =
    product.oldPrice > product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100
        )
      : 0;

  const wishlistActive = isInWishlist(product.id);

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((total, review) => total + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : product.rating || 0;

  const handleWishlist = () => {
    toggleWishlist(product);

    showNotification(
      wishlistActive ? "Removed from Wishlist" : "Added to Wishlist"
    );
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    showNotification("Product added to cart successfully!");
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate("/cart");
  };

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();

    if (!reviewName.trim() || !reviewComment.trim()) {
      showNotification("Please fill in all review details.");
      return;
    }

    const newReview = {
      id: Date.now(),
      name: reviewName.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: new Date().toLocaleDateString("en-IN"),
    };

    setReviews((prev) => [newReview, ...prev]);

    setReviewName("");
    setReviewComment("");
    setReviewRating(5);

    showNotification("Your review has been submitted!");
  };

  const handleDeleteReview = (reviewId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmDelete) return;

    setReviews((prev) =>
      prev.filter((review) => review.id !== reviewId)
    );

    showNotification("Review deleted successfully.");
  };

  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        String(item.id) !== String(product.id)
    )
    .slice(0, 4);

  return (
    <main className="product-details-page">
      {notification && (
        <div className="product-notification">
          <CheckCircle size={20} />
          <span>{notification}</span>

          <button
            onClick={() => setNotification("")}
            aria-label="Close notification"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <div className="details-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Products</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <section className="product-details-container">
        <div className="product-gallery">
          <div className="main-product-image">
            {discount > 0 && (
              <span className="details-discount">
                {discount}% OFF
              </span>
            )}

            <button
              type="button"
              onClick={handleWishlist}
              aria-label={
                wishlistActive
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
              className="details-wishlist-btn"
            >
              <Heart
                size={21}
                fill={wishlistActive ? "#e87525" : "none"}
              />
            </button>

            <img
              src={activeImage || product.image}
              alt={product.name}
            />
          </div>

          {productImages.length > 1 && (
            <div className="product-image-thumbnails">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  className={`thumbnail ${
                    activeImage === image ? "active-thumbnail" : ""
                  }`}
                  onClick={() => setActiveImage(image)}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product-information">
          <span className="product-category-label">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <div className="product-rating">
            <div className="rating-stars">
              <Star size={17} fill="#ff9f00" color="#ff9f00" />
              <strong>
                {Number(averageRating) > 0 ? averageRating : "New"}
              </strong>
            </div>

            <span>
              {reviews.length} Customer Review
              {reviews.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="details-divider"></div>

          <div className="details-price">
            <h2>
              ₹{Number(product.price).toLocaleString("en-IN")}
            </h2>

            {discount > 0 && (
              <>
                <del>
                  ₹{Number(product.oldPrice).toLocaleString("en-IN")}
                </del>
                <span>{discount}% OFF</span>
              </>
            )}
          </div>

          <p className="tax-info">Inclusive of all taxes</p>

          <div className="details-description">
            <h3>Product Description</h3>

            <p>
              {product.description ||
                `Explore ${product.name} from our ${product.category} collection.
                Enjoy quality, great value and a convenient shopping experience
                with BuyNow.`}
            </p>
          </div>

          <div className="stock-status">
            <Check size={17} />
            <span>In Stock - Ready to Ship</span>
          </div>

          <div className="quantity-section">
            <h3>Quantity</h3>

            <div className="quantity-control">
              <button
                onClick={decreaseQuantity}
                disabled={quantity === 1}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>

              <span>{quantity}</span>

              <button
                onClick={increaseQuantity}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="details-action-buttons">
            <button
              className="details-cart-btn"
              onClick={handleAddToCart}
            >
              <ShoppingCart size={19} />
              Add to Cart
            </button>

            <button
              className="details-buy-btn"
              onClick={handleBuyNow}
            >
              <Zap size={19} />
              Buy Now
            </button>
          </div>

          <div className="product-benefits">
            <div>
              <Truck size={22} />
              <span>
                <strong>Free Delivery</strong>
                <small>On eligible orders</small>
              </span>
            </div>

            <div>
              <ShieldCheck size={22} />
              <span>
                <strong>Secure Shopping</strong>
                <small>Safe checkout experience</small>
              </span>
            </div>

            <div>
              <RotateCcw size={22} />
              <span>
                <strong>Easy Returns</strong>
                <small>Hassle-free returns</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}

      <section className="product-reviews-section">
        <div className="reviews-heading">
          <div>
            <span>CUSTOMER FEEDBACK</span>
            <h2>Customer Reviews</h2>
          </div>

          <div className="reviews-summary">
            <Star size={22} fill="#ff9f00" color="#ff9f00" />
            <strong>
              {Number(averageRating) > 0 ? averageRating : "New"}
            </strong>
            <span>({reviews.length} reviews)</span>
          </div>
        </div>

        <div className="reviews-layout">
          <form
            className="review-form"
            onSubmit={handleSubmitReview}
          >
            <h3>Write a Review</h3>

            <label>Your Rating</label>

            <div className="review-star-input">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setReviewRating(star)}
                  aria-label={`Rate ${star} stars`}
                >
                  <Star
                    size={27}
                    fill={star <= reviewRating ? "#ff9f00" : "none"}
                    color={star <= reviewRating ? "#ff9f00" : "#c9b8aa"}
                  />
                </button>
              ))}
            </div>

            <label htmlFor="reviewName">Your Name</label>

            <input
              id="reviewName"
              type="text"
              placeholder="Enter your name"
              value={reviewName}
              onChange={(e) => setReviewName(e.target.value)}
              maxLength={50}
            />

            <label htmlFor="reviewComment">Your Review</label>

            <textarea
              id="reviewComment"
              placeholder="Share your experience with this product..."
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              rows="5"
              maxLength={500}
            />

            <button type="submit" className="submit-review-btn">
              <MessageSquare size={18} />
              Submit Review
            </button>
          </form>

          <div className="reviews-list">
            <h3>What Customers Say</h3>

            {reviews.length === 0 ? (
              <div className="no-reviews">
                <MessageSquare size={35} />
                <h4>No Reviews Yet</h4>
                <p>Be the first to share your experience!</p>
              </div>
            ) : (
              reviews.map((review) => (
                <div className="review-card" key={review.id}>
                  <div className="review-card-top">
                    <div className="review-customer">
                      <div className="review-avatar">
                        {review.name.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <h4>{review.name}</h4>
                        <span>{review.date}</span>
                      </div>
                    </div>

                    <button
                      className="delete-review-btn"
                      onClick={() => handleDeleteReview(review.id)}
                      aria-label="Delete review"
                      title="Delete review"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <div className="review-card-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={16}
                        fill={
                          star <= review.rating ? "#ff9f00" : "none"
                        }
                        color={
                          star <= review.rating ? "#ff9f00" : "#c9b8aa"
                        }
                      />
                    ))}
                  </div>

                  <p>{review.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="related-products-section">
          <div className="related-heading">
            <div>
              <span>YOU MAY ALSO LIKE</span>
              <h2>Related Products</h2>
            </div>

            <Link to="/products">View All</Link>
          </div>

          <div className="related-products-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductDetails;
