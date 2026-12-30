import React from "react";
import { Link, useLocation } from "react-router-dom";

import {
  CheckCircle,
  Package,
  ShoppingBag,
  ArrowRight,
  MapPin,
  CreditCard,
  CalendarDays,
  Receipt,
} from "lucide-react";

import "./OrderSuccess.css";

const OrderSuccess = () => {
  const location = useLocation();

  const getOrder = () => {
    try {
      const stateOrder = location.state?.order;

      if (stateOrder && typeof stateOrder === "object") {
        return stateOrder;
      }

      const savedOrder = localStorage.getItem("latestOrder");

      if (!savedOrder) return null;

      const parsedOrder = JSON.parse(savedOrder);

      if (
        !parsedOrder ||
        typeof parsedOrder !== "object" ||
        !parsedOrder.orderId
      ) {
        return null;
      }

      return parsedOrder;
    } catch (error) {
      console.error("Order data error:", error);
      return null;
    }
  };

  const order = getOrder();

  const customer = order?.customer || {};
  const products = Array.isArray(order?.products)
    ? order.products
    : [];

  const totalAmount = Number(order?.totalAmount) || 0;

  const formatPrice = (price) =>
    `₹${(Number(price) || 0).toLocaleString("en-IN")}`;

  if (!order) {
    return (
      <div className="order-not-found">
        <div className="order-not-found-icon">
          <Package size={45} />
        </div>

        <h2>No Order Information Found</h2>

        <p>
          We couldn't find your recent order details.
        </p>

        <Link to="/products">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="order-success-page">
      <div className="order-success-container">

        {/* Success Header */}

        <div className="order-success-card">

          <div className="success-icon">
            <CheckCircle size={65} />
          </div>

          <span className="success-badge">
            Order Confirmed
          </span>

          <h1>Order Placed Successfully!</h1>

          <p className="success-message">
            Thank you for shopping with BuyNow.
            Your order has been successfully placed.
          </p>

          <div className="order-id-box">
            <span>YOUR ORDER ID</span>

            <strong>
              {order.orderId || "N/A"}
            </strong>
          </div>

          {/* Order Information */}

          <div className="success-order-details">

            <div>
              <CalendarDays size={19} />

              <span>Order Date</span>

              <strong>
                {order.orderDate || "N/A"}
              </strong>
            </div>

            <div>
              <CreditCard size={19} />

              <span>Payment Method</span>

              <strong>
                {order.paymentMethod || "N/A"}
              </strong>
            </div>

            <div>
              <Package size={19} />

              <span>Order Status</span>

              <strong className="confirmed-status">
                {order.orderStatus || "Confirmed"}
              </strong>
            </div>

            <div>
              <Receipt size={19} />

              <span>Total Amount</span>

              <strong className="success-total">
                {formatPrice(totalAmount)}
              </strong>
            </div>

          </div>

          {/* Delivery Address */}

          <div className="success-delivery">

            <div className="success-section-icon">
              <MapPin size={22} />
            </div>

            <div>
              <h3>Delivery Address</h3>

              <p>
                <strong>
                  {customer.fullName || "Customer"}
                </strong>
                <br />

                {customer.address || "Address unavailable"}
                <br />

                {customer.city || ""}
                {customer.state ? `, ${customer.state}` : ""}
                {customer.pincode
                  ? ` - ${customer.pincode}`
                  : ""}
                <br />

                {customer.phone
                  ? `Phone: ${customer.phone}`
                  : ""}
              </p>
            </div>

          </div>

          {/* Ordered Products */}

          <div className="success-products">

            <h3>
              <ShoppingBag size={20} />
              Ordered Products
            </h3>

            {products.length > 0 ? (
              products.map((item, index) => {

                const quantity = Number(item.quantity) || 1;
                const price = Number(item.price) || 0;

                return (
                  <div
                    className="success-product-item"
                    key={item.id || item._id || index}
                  >

                    <img
                      src={item.image || ""}
                      alt={item.name || "Product"}
                      onError={(e) => {
                        e.currentTarget.style.visibility = "hidden";
                      }}
                    />

                    <div className="success-product-info">
                      <h4>
                        {item.name || "Product"}
                      </h4>

                      <p>
                        Quantity: {quantity}
                      </p>
                    </div>

                    <strong>
                      {formatPrice(price * quantity)}
                    </strong>

                  </div>
                );
              })
            ) : (
              <p className="no-products">
                Product information unavailable.
              </p>
            )}

            <div className="success-products-total">
              <span>Grand Total</span>

              <strong>
                {formatPrice(totalAmount)}
              </strong>
            </div>

          </div>

          {/* Actions */}

          <div className="success-actions">

            <Link
              to="/products"
              className="shop-again-btn"
            >
              <ShoppingBag size={18} />
              Continue Shopping
            </Link>

            <Link
              to="/orders"
              className="view-orders-btn"
            >
              View My Orders
              <ArrowRight size={18} />
            </Link>

          </div>

          <Link to="/" className="success-home-link">
            Back to Home
          </Link>

        </div>

      </div>
    </div>
  );
};

export default OrderSuccess;