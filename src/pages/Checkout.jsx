import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  MapPin,
  CreditCard,
  ShoppingBag,
  ArrowLeft,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { useShop } from "../context/ShopContext";
import "./Checkout.css";

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useShop();
  const navigate = useNavigate();

  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "Cash on Delivery",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      if (!/^\d{0,10}$/.test(value)) return;
    }

    if (name === "pincode") {
      if (!/^\d{0,6}$/.test(value)) return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (isPlacingOrder) return;

    if (!cart || cart.length === 0) {
      alert("Your cart is empty!");
      navigate("/products");
      return;
    }

    const customer = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone,
      address: form.address.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode,
    };

    if (customer.fullName.length < 3) {
      alert("Please enter a valid full name.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(customer.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(customer.phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (customer.address.length < 10) {
      alert("Please enter a complete delivery address.");
      return;
    }

    if (!customer.city || !customer.state) {
      alert("Please enter your city and state.");
      return;
    }

    if (!/^\d{6}$/.test(customer.pincode)) {
      alert("Please enter a valid 6-digit PIN code.");
      return;
    }

    if (
      !["Cash on Delivery", "UPI", "Card"].includes(
        form.paymentMethod
      )
    ) {
      alert("Please select a valid payment method.");
      return;
    }

    const subtotal = cart.reduce(
      (total, item) =>
        total +
        Number(item.price || 0) *
          Number(item.quantity || 1),
      0
    );

    if (
      !Number.isFinite(subtotal) ||
      subtotal <= 0
    ) {
      alert("Invalid order amount.");
      return;
    }

    setIsPlacingOrder(true);

    try {
      const order = {
        orderId: "BN" + Date.now(),

        customer,

        products: cart.map((item) => ({
          ...item,
          price: Number(item.price),
          quantity: Number(item.quantity) || 1,
        })),

        subtotal,
        shipping: 0,
        totalAmount: subtotal,

        paymentMethod: form.paymentMethod,

        paymentStatus:
          form.paymentMethod === "Cash on Delivery"
            ? "Pending"
            : "Demo - Not Processed",

        orderStatus: "Confirmed",

        orderDate: new Date().toISOString(),
      };

      let previousOrders = [];

      try {
        const storedOrders = JSON.parse(
          localStorage.getItem("orders") || "[]"
        );

        previousOrders = Array.isArray(storedOrders)
          ? storedOrders
          : [];
      } catch {
        previousOrders = [];
      }

      const updatedOrders = [
        ...previousOrders,
        order,
      ];

      localStorage.setItem(
        "orders",
        JSON.stringify(updatedOrders)
      );

      localStorage.setItem(
        "latestOrder",
        JSON.stringify(order)
      );

      clearCart();

      navigate("/order-success", {
        state: { order },
        replace: true,
      });

    } catch (error) {
      console.error("Order placement error:", error);

      alert(
        "Unable to place your order. Please try again."
      );

      setIsPlacingOrder(false);
    }
  };

  if (!cart || cart.length === 0) {
    return (
      <div className="checkout-empty">
        <ShoppingBag size={55} />

        <h2>Your cart is empty</h2>

        <p>
          Add some products before proceeding to checkout.
        </p>

        <Link to="/products">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">

        <div className="checkout-heading">
          <h1>Checkout</h1>

          <p>
            Complete your details to place your order.
          </p>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="checkout-layout">

            <div className="checkout-left">

              {/* Delivery Information */}

              <div className="checkout-card">

                <h2>
                  <MapPin size={21} />
                  Delivery Information
                </h2>

                <div className="checkout-form-grid">

                  <div className="checkout-field">
                    <label htmlFor="fullName">
                      Full Name
                    </label>

                    <input
                      id="fullName"
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={form.fullName}
                      onChange={handleChange}
                      minLength={3}
                      required
                    />
                  </div>

                  <div className="checkout-field">
                    <label htmlFor="email">
                      Email Address
                    </label>

                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="checkout-field">
                    <label htmlFor="phone">
                      Phone Number
                    </label>

                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter 10-digit phone number"
                      value={form.phone}
                      onChange={handleChange}
                      maxLength={10}
                      inputMode="numeric"
                      required
                    />
                  </div>

                  <div className="checkout-field">
                    <label htmlFor="pincode">
                      PIN Code
                    </label>

                    <input
                      id="pincode"
                      type="text"
                      name="pincode"
                      placeholder="Enter 6-digit PIN code"
                      value={form.pincode}
                      onChange={handleChange}
                      maxLength={6}
                      inputMode="numeric"
                      required
                    />
                  </div>

                  <div className="checkout-field full-width">
                    <label htmlFor="address">
                      Full Address
                    </label>

                    <textarea
                      id="address"
                      name="address"
                      placeholder="House number, street, area..."
                      value={form.address}
                      onChange={handleChange}
                      minLength={10}
                      required
                    />
                  </div>

                  <div className="checkout-field">
                    <label htmlFor="city">
                      City
                    </label>

                    <input
                      id="city"
                      type="text"
                      name="city"
                      placeholder="Enter city"
                      value={form.city}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="checkout-field">
                    <label htmlFor="state">
                      State
                    </label>

                    <input
                      id="state"
                      type="text"
                      name="state"
                      placeholder="Enter state"
                      value={form.state}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>
              </div>

              {/* Payment Method */}

              <div className="checkout-card">

                <h2>
                  <CreditCard size={21} />
                  Payment Method
                </h2>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={
                      form.paymentMethod === "Cash on Delivery"
                    }
                    onChange={handleChange}
                  />

                  <div>
                    <strong>Cash on Delivery</strong>
                    <p>
                      Pay when your order arrives.
                    </p>
                  </div>
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="UPI"
                    checked={form.paymentMethod === "UPI"}
                    onChange={handleChange}
                  />

                  <div>
                    <strong>UPI Payment</strong>
                    <p>
                      Demo option - no actual payment will be processed.
                    </p>
                  </div>
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Card"
                    checked={form.paymentMethod === "Card"}
                    onChange={handleChange}
                  />

                  <div>
                    <strong>Credit / Debit Card</strong>
                    <p>
                      Demo option - no actual payment will be processed.
                    </p>
                  </div>
                </label>

              </div>

            </div>

            {/* Order Summary */}

            <div className="checkout-summary">

              <h2>Order Summary</h2>

              <div className="checkout-products">

                {cart.map((item) => (
                  <div
                    className="checkout-product"
                    key={item.id}
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    <div>
                      <h4>{item.name}</h4>

                      <p>
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <strong>
                      ₹
                      {(
                        Number(item.price) *
                        Number(item.quantity)
                      ).toLocaleString("en-IN")}
                    </strong>

                  </div>
                ))}

              </div>

              <div className="checkout-summary-row">
                <span>Subtotal</span>

                <span>
                  ₹{Number(cartTotal).toLocaleString("en-IN")}
                </span>
              </div>

              <div className="checkout-summary-row">
                <span>Shipping</span>

                <span className="checkout-free">
                  FREE
                </span>
              </div>

              <div className="checkout-summary-row">
                <span>Tax</span>

                <span>Included</span>
              </div>

              <div className="checkout-total">

                <span>Total</span>

                <strong>
                  ₹{Number(cartTotal).toLocaleString("en-IN")}
                </strong>

              </div>

              <button
                type="submit"
                className="place-order-btn"
                disabled={isPlacingOrder}
              >
                {isPlacingOrder
                  ? "Placing Order..."
                  : "Place Order"}
              </button>

              <div className="checkout-benefits">

                <p>
                  <ShieldCheck size={17} />
                  Safe and secure checkout
                </p>

                <p>
                  <Truck size={17} />
                  Free delivery available
                </p>

              </div>

              <Link
                to="/cart"
                className="back-to-cart"
              >
                <ArrowLeft size={16} />
                Back to Cart
              </Link>

            </div>

          </div>
        </form>

      </div>
    </div>
  );
};

export default Checkout;