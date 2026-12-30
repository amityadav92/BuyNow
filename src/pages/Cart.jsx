import React from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShoppingCart,
} from "lucide-react";

import { useShop } from "../context/ShopContext";
import "./Cart.css";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useShop();

  const increaseQuantity = (item) => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const decreaseQuantity = (item) => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-icon">
          <ShoppingBag size={55} />
        </div>

        <h2>Your Cart is Empty</h2>

        <p>
          Looks like you haven't added anything to your cart yet.
        </p>

        <Link to="/products" className="continue-shopping-btn">
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">

        {/* Page Heading */}

        <div className="cart-heading">
          <div>
            <span className="cart-subtitle">
              YOUR SHOPPING BAG
            </span>

            <h1>Shopping Cart</h1>

            <p>
              You have {cart.length} different product(s) in your cart.
            </p>
          </div>

          <Link to="/products" className="back-shopping">
            <ArrowLeft size={17} />
            Continue Shopping
          </Link>
        </div>

        {/* Cart Layout */}

        <div className="cart-layout">

          {/* Cart Products */}

          <div className="cart-products">

            <h2 className="cart-section-title">
              Cart Products ({cart.length})
            </h2>

            {cart.map((item) => (

              <div className="cart-item" key={item.id}>

                <div className="cart-item-image">
                  <img
                    src={item.image}
                    alt={item.name}
                  />
                </div>

                <div className="cart-item-details">

                  <h3>{item.name}</h3>

                  <p className="cart-item-category">
                    {item.category}
                  </p>

                  <h4>
                    ₹{item.price.toLocaleString("en-IN")}
                  </h4>

                  <div className="quantity-control">

                    <span className="quantity-label">
                      Quantity
                    </span>

                    <div className="quantity-buttons">

                      <button
                        onClick={() => decreaseQuantity(item)}
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={15} />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(item)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={15} />
                      </button>

                    </div>

                  </div>

                </div>

                <div className="cart-item-actions">

                  <h3>
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </h3>

                  <button
                    className="remove-cart-item"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={17} />
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* Order Summary */}

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>

              <span>
                ₹{cartTotal.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>

              <span className="free-shipping">
                FREE
              </span>
            </div>

            <div className="summary-row">
              <span>Tax</span>

              <span>Included</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">

              <span>Total Amount</span>

              <strong>
                ₹{cartTotal.toLocaleString("en-IN")}
              </strong>

            </div>

            <Link to="/checkout" className="checkout-btn">
              <ShoppingCart size={19} />
              Proceed to Checkout
            </Link>

            <p className="secure-checkout">
              Secure and easy shopping experience.
            </p>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Cart;