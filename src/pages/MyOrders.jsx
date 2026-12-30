import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Package,
  CalendarDays,
  ShoppingBag,
  ArrowRight,
  XCircle,
  CheckCircle,
  Clock,
  Truck,
  CreditCard,
  MapPin,
  ClipboardList,
} from "lucide-react";

import "./MyOrders.css";

const MyOrders = () => {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const savedOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    setOrders(savedOrders.reverse());
  };

  const handleCancelOrder = (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    const savedOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    const updatedOrders = savedOrders.map((order) =>
      order.orderId === orderId
        ? { ...order, orderStatus: "Cancelled" }
        : order
    );

    localStorage.setItem("orders", JSON.stringify(updatedOrders));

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
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Confirmed":
        return <CheckCircle size={16} />;

      case "Delivered":
        return <Truck size={16} />;

      case "Cancelled":
        return <XCircle size={16} />;

      default:
        return <Clock size={16} />;
    }
  };

  const getPaymentStatus = (order) => {
    if (order.paymentStatus) {
      return order.paymentStatus;
    }

    return order.paymentMethod === "Cash on Delivery"
      ? "Pending"
      : "Demo - Not Processed";
  };

  return (
    <div className="my-orders-page">

      <div className="my-orders-header">
        <div>
          <span className="orders-subtitle">
            YOUR PURCHASES
          </span>

          <h1>My Orders</h1>

          <p>
            Track your orders and manage your purchases.
          </p>
        </div>

        <div className="orders-header-icon">
          <ShoppingBag size={35} />
        </div>
      </div>

      <div className="orders-summary">
        <div className="summary-card">
          <div className="summary-icon">
            <Package />
          </div>

          <div>
            <h3>{orders.length}</h3>
            <p>Total Orders</p>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            <CheckCircle />
          </div>

          <div>
            <h3>
              {
                orders.filter(
                  (order) => order.orderStatus === "Confirmed"
                ).length
              }
            </h3>

            <p>Confirmed</p>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            <Truck />
          </div>

          <div>
            <h3>
              {
                orders.filter(
                  (order) => order.orderStatus === "Delivered"
                ).length
              }
            </h3>

            <p>Delivered</p>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">
            <XCircle />
          </div>

          <div>
            <h3>
              {
                orders.filter(
                  (order) => order.orderStatus === "Cancelled"
                ).length
              }
            </h3>

            <p>Cancelled</p>
          </div>
        </div>
      </div>

      <div className="orders-section">

        <div className="orders-section-heading">
          <div>
            <h2>Recent Orders</h2>
            <p>All your placed orders in one place.</p>
          </div>

          <span className="orders-count">
            {orders.length} Orders
          </span>
        </div>

        {orders.length === 0 ? (

          <div className="empty-orders">

            <div className="empty-orders-icon">
              <ClipboardList size={55} />
            </div>

            <h2>No Orders Yet!</h2>

            <p>
              You haven't placed any orders yet.
              Start shopping and your orders will appear here.
            </p>

            <button
              onClick={() => navigate("/products")}
              className="start-shopping-btn"
            >
              Start Shopping
              <ArrowRight size={18} />
            </button>

          </div>

        ) : (

          <div className="orders-list">

            {orders.map((order) => (

              <div
                className="order-card"
                key={order.orderId}
              >

                <div className="order-card-header">

                  <div className="order-id-info">
                    <div className="order-icon">
                      <Package size={21} />
                    </div>

                    <div>
                      <span>ORDER ID</span>
                      <h3>{order.orderId}</h3>
                    </div>
                  </div>

                  <div
                    className={`order-status ${
                      order.orderStatus?.toLowerCase()
                    }`}
                  >
                    {getStatusIcon(order.orderStatus)}

                    {order.orderStatus || "Confirmed"}
                  </div>

                </div>

                <div className="order-info-row">

                  <div className="order-info-item">
                    <CalendarDays size={18} />

                    <div>
                      <span>Order Date</span>
                      <p>
                        {new Date(order.orderDate).toLocaleDateString(
                          "en-IN"
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="order-info-item">
                    <CreditCard size={18} />

                    <div>
                      <span>Payment Method</span>
                      <p>{order.paymentMethod || "Not Available"}</p>
                    </div>
                  </div>

                  <div className="order-info-item">
                    <MapPin size={18} />

                    <div>
                      <span>Delivery Location</span>
                      <p>
                        {order.customer?.city || "Not Available"}
                      </p>
                    </div>
                  </div>

                </div>

                <div className="ordered-products">

                  <h4>Ordered Products</h4>

                  {order.products?.map((product, index) => (

                    <div
                      className="ordered-product"
                      key={`${product.id || product._id || index}`}
                    >

                      <div className="ordered-product-image">
                        <img
                          src={product.image}
                          alt={product.name}
                        />
                      </div>

                      <div className="ordered-product-info">
                        <h5>{product.name}</h5>

                        <p>
                          Quantity: {product.quantity || 1}
                        </p>
                      </div>

                      <div className="ordered-product-price">
                        ₹
                        {(
                          Number(product.price || 0) *
                          Number(product.quantity || 1)
                        ).toLocaleString("en-IN")}
                      </div>

                    </div>

                  ))}

                </div>

                <div className="order-payment-info">

                  <div>
                    <span>Payment Status</span>

                    <strong className="payment-status">
                      {getPaymentStatus(order)}
                    </strong>
                  </div>

                  <div className="order-total">
                    <span>Total Amount</span>

                    <h3>
                      ₹
                      {Number(
                        order.totalAmount || 0
                      ).toLocaleString("en-IN")}
                    </h3>
                  </div>

                </div>

                <div className="order-card-footer">

                  <button
                    className="view-order-btn"
                    onClick={() =>
                      navigate(`/order-details/${order.orderId}`)
                    }
                  >
                    View Details
                    <ArrowRight size={17} />
                  </button>

                  {order.orderStatus !== "Cancelled" &&
                    order.orderStatus !== "Delivered" && (

                    <button
                      className="cancel-order-btn"
                      onClick={() =>
                        handleCancelOrder(order.orderId)
                      }
                    >
                      <XCircle size={17} />
                      Cancel Order
                    </button>

                  )}

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default MyOrders;
