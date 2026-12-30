import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  Package,
  ShoppingBag,
  CalendarDays,
  MapPin,
  CreditCard,
  ArrowLeft,
  CheckCircle,
  Truck,
  Eye,
  XCircle,
} from "lucide-react";

import "./Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load orders safely
  useEffect(() => {
    try {
      const savedOrders = localStorage.getItem("orders");

      if (!savedOrders) {
        setOrders([]);
        return;
      }

      const parsedOrders = JSON.parse(savedOrders);

      if (!Array.isArray(parsedOrders)) {
        setOrders([]);
        return;
      }

      const validOrders = parsedOrders.filter(
        (order) =>
          order &&
          typeof order === "object" &&
          order.orderId
      );

      setOrders([...validOrders].reverse());

    } catch (error) {
      console.error("Unable to load orders:", error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Format price
  const formatPrice = (price) => {
    return `₹${(Number(price) || 0).toLocaleString("en-IN")}`;
  };

  // Status styling
  const getStatusClass = (status) => {
    const normalizedStatus = String(status || "Confirmed")
      .toLowerCase();

    if (normalizedStatus.includes("cancel")) {
      return "status-cancelled";
    }

    if (normalizedStatus.includes("deliver")) {
      return "status-delivered";
    }

    if (normalizedStatus.includes("pending")) {
      return "status-pending";
    }

    return "status-confirmed";
  };

  // Cancel order
  const handleCancelOrder = (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      if (!Array.isArray(savedOrders)) {
        alert("Unable to cancel order.");
        return;
      }

      const selectedOrder = savedOrders.find(
        (order) => order.orderId === orderId
      );

      if (!selectedOrder) {
        alert("Order not found.");
        return;
      }

      if (
        selectedOrder.orderStatus === "Cancelled" ||
        selectedOrder.orderStatus === "Delivered"
      ) {
        alert("This order cannot be cancelled.");
        return;
      }

      const updatedOrders = savedOrders.map((order) =>
        order.orderId === orderId
          ? {
              ...order,
              orderStatus: "Cancelled",
            }
          : order
      );

      localStorage.setItem(
        "orders",
        JSON.stringify(updatedOrders)
      );

      // Update latest order
      const latestOrder = JSON.parse(
        localStorage.getItem("latestOrder") || "null"
      );

      if (latestOrder?.orderId === orderId) {
        localStorage.setItem(
          "latestOrder",
          JSON.stringify({
            ...latestOrder,
            orderStatus: "Cancelled",
          })
        );
      }

      setOrders([...updatedOrders].reverse());

      alert("Your order has been cancelled successfully!");

    } catch (error) {
      console.error("Unable to cancel order:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="orders-loading">
        <div className="orders-loader"></div>
        <p>Loading your orders...</p>
      </div>
    );
  }

  // Empty orders
  if (orders.length === 0) {
    return (
      <div className="orders-empty">

        <div className="orders-empty-icon">
          <ShoppingBag size={55} />
        </div>

        <h2>No Orders Yet</h2>

        <p>
          You haven't placed any orders yet.
          Start shopping and your purchases will appear here.
        </p>

        <Link
          to="/products"
          className="orders-shop-btn"
        >
          <ShoppingBag size={18} />
          Start Shopping
        </Link>

      </div>
    );
  }

  return (
    <div className="orders-page">

      <div className="orders-container">

        {/* Page Heading */}

        <div className="orders-heading">

          <div>
            <span className="orders-subtitle">
              YOUR PURCHASES
            </span>

            <h1>My Orders</h1>

            <p>
              Track and manage all your purchases in one place.
            </p>
          </div>

          <div className="orders-count">
            <Package size={20} />

            <span>
              {orders.length}{" "}
              {orders.length === 1 ? "Order" : "Orders"}
            </span>
          </div>

        </div>

        {/* Orders List */}

        <div className="orders-list">

          {orders.map((order, index) => {

            const customer = order.customer || {};

            const products = Array.isArray(order.products)
              ? order.products
              : [];

            const status = order.orderStatus || "Confirmed";

            const canCancel =
              status.toLowerCase() !== "cancelled" &&
              status.toLowerCase() !== "delivered";

            return (
              <div
                className="order-card"
                key={order.orderId || index}
              >

                {/* Order Header */}

                <div className="order-header">

                  <div className="order-id-info">

                    <span>ORDER ID</span>

                    <h3>{order.orderId}</h3>

                  </div>

                  <div
                    className={`order-status ${getStatusClass(status)}`}
                  >
                    {status.toLowerCase() === "cancelled" ? (
                      <XCircle size={16} />
                    ) : (
                      <CheckCircle size={16} />
                    )}

                    {status}

                  </div>

                </div>

                {/* Order Information */}

                <div className="order-info">

                  <div>
                    <CalendarDays size={18} />

                    <span>
                      {order.orderDate || "Date unavailable"}
                    </span>
                  </div>

                  <div>
                    <CreditCard size={18} />

                    <span>
                      {order.paymentMethod || "Not specified"}
                    </span>
                  </div>

                  <div>
                    <MapPin size={18} />

                    <span>
                      {customer.city || "City unavailable"}
                      {customer.state
                        ? `, ${customer.state}`
                        : ""}
                    </span>
                  </div>

                </div>

                {/* Ordered Products */}

                <div className="order-products">

                  <h4 className="order-section-title">
                    <ShoppingBag size={18} />
                    Ordered Items ({products.length})
                  </h4>

                  {products.length > 0 ? (

                    products.map((item, itemIndex) => {

                      const quantity = Number(item.quantity) || 1;

                      const price = Number(item.price) || 0;

                      return (
                        <div
                          className="order-product"
                          key={`${order.orderId}-${item.id || itemIndex}`}
                        >

                          <img
                            src={item.image || ""}
                            alt={item.name || "Product"}
                            onError={(e) => {
                              e.currentTarget.style.visibility = "hidden";
                            }}
                          />

                          <div className="order-product-details">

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

                    <p className="orders-no-products">
                      Product information unavailable.
                    </p>

                  )}

                </div>

                {/* Delivery Address */}

                <div className="order-address">

                  <h4>
                    <MapPin size={17} />
                    Delivery Address
                  </h4>

                  <p>
                    <strong>
                      {customer.fullName || "Customer"}
                    </strong>

                    {customer.address
                      ? `, ${customer.address}`
                      : ""}

                    {customer.city
                      ? `, ${customer.city}`
                      : ""}

                    {customer.state
                      ? `, ${customer.state}`
                      : ""}

                    {customer.pincode
                      ? ` - ${customer.pincode}`
                      : ""}
                  </p>

                  {customer.phone && (
                    <p>
                      Phone: {customer.phone}
                    </p>
                  )}

                </div>

                {/* Order Footer */}

                <div className="order-footer">

                  <div className="order-total">

                    <span>Total Amount</span>

                    <h2>
                      {formatPrice(order.totalAmount)}
                    </h2>

                  </div>

                  <div className="order-confirmed">

                    {status === "Cancelled" ? (
                      <XCircle size={19} />
                    ) : (
                      <Truck size={19} />
                    )}

                    <span>
                      {status === "Cancelled"
                        ? "Order Cancelled"
                        : status === "Delivered"
                        ? "Successfully Delivered"
                        : "Order Confirmed"}
                    </span>

                  </div>

                </div>

                {/* Order Actions */}

                <div className="order-details-action">

                  <Link
                    to={`/order-details/${order.orderId}`}
                    className="view-order-btn"
                  >
                    <Eye size={18} />

                    View Details
                  </Link>

                  {canCancel && (

                    <button
                      type="button"
                      className="cancel-order-btn"
                      onClick={() =>
                        handleCancelOrder(order.orderId)
                      }
                    >
                      <XCircle size={18} />

                      Cancel Order
                    </button>

                  )}

                </div>

              </div>
            );

          })}

        </div>

        {/* Continue Shopping */}

        <div className="orders-bottom">

          <Link to="/products">

            <ArrowLeft size={18} />

            Continue Shopping

          </Link>

        </div>

      </div>

    </div>
  );
};

export default Orders;
