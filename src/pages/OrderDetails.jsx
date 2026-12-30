import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Package,
  MapPin,
  CreditCard,
  CalendarDays,
  ArrowLeft,
  CheckCircle,
  Truck,
  ShoppingBag,
  Clock,
  XCircle,
} from "lucide-react";

import "./OrderDetails.css";

const OrderDetails = () => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      const foundOrder = Array.isArray(savedOrders)
        ? savedOrders.find((item) => item?.orderId === id)
        : null;

      setOrder(foundOrder || null);
    } catch (error) {
      console.error("Unable to load order:", error);
      setOrder(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString("en-IN");
  };

  const getStatusClass = (status) => {
    const value = String(status || "").toLowerCase();

    if (value === "delivered") return "status-delivered";
    if (value === "cancelled") return "status-cancelled";
    if (value === "pending") return "status-pending";

    return "status-confirmed";
  };

  const isCOD = (method) => {
    const value = String(method || "").toLowerCase();

    return (
      value === "cod" ||
      value === "cash on delivery"
    );
  };

  if (loading) {
    return (
      <div className="order-details-loading">
        <div className="order-details-loader"></div>
        <p>Loading order details...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="order-not-found">
        <Package size={55} />

        <h2>Order Not Found</h2>

        <p>
          We couldn't find the order you're looking for.
        </p>

        <Link to="/orders" className="back-orders-btn">
          <ArrowLeft size={18} />
          Back to Orders
        </Link>
      </div>
    );
  }

  const customer = order.customer || {};
  const products = Array.isArray(order.products)
    ? order.products
    : [];

  const orderStatus = order.orderStatus || "Confirmed";

  const isCancelled =
    String(orderStatus).toLowerCase() === "cancelled";

  const isDelivered =
    String(orderStatus).toLowerCase() === "delivered";

  const codPayment = isCOD(order.paymentMethod);

  return (
    <div className="order-details-page">
      <div className="order-details-container">

        <Link to="/orders" className="back-orders-link">
          <ArrowLeft size={18} />
          Back to My Orders
        </Link>

        {/* Heading */}
        <div className="order-details-heading">
          <div>
            <h1>Order Details</h1>
            <p>
              Review your order information and items.
            </p>
          </div>

          <span
            className={`details-status ${getStatusClass(orderStatus)}`}
          >
            {isCancelled ? (
              <XCircle size={17} />
            ) : (
              <CheckCircle size={17} />
            )}

            {orderStatus}
          </span>
        </div>

        {/* Order Information */}
        <div className="order-id-card">
          <div>
            <span>Order ID</span>
            <h3>{order.orderId}</h3>
          </div>

          <div>
            <span>Order Date</span>
            <h3>{order.orderDate || "Not available"}</h3>
          </div>
        </div>

        <div className="order-details-grid">

          {/* Main Section */}
          <div className="order-details-main">

            {/* Products */}
            <div className="details-card">
              <h2>
                <ShoppingBag size={21} />
                Ordered Products
              </h2>

              {products.length > 0 ? (
                products.map((product, index) => {
                  const quantity = Number(product.quantity) || 1;
                  const price = Number(product.price) || 0;

                  return (
                    <div
                      className="details-product"
                      key={product._id || index}
                    >
                      <img
                        src={
                          product.image ||
                          "https://placehold.co/100x100?text=Product"
                        }
                        alt={product.name || "Product"}
                      />

                      <div className="details-product-info">
                        <h3>
                          {product.name || "Product"}
                        </h3>

                        <p>
                          {product.category || "General"}
                        </p>

                        <span>
                          Quantity: {quantity}
                        </span>
                      </div>

                      <strong>
                        ₹{formatPrice(price * quantity)}
                      </strong>
                    </div>
                  );
                })
              ) : (
                <p className="orders-no-products">
                  No products found in this order.
                </p>
              )}
            </div>

            {/* Delivery Information */}
            <div className="details-card">
              <h2>
                <MapPin size={21} />
                Delivery Information
              </h2>

              <div className="delivery-details">
                <h3>
                  {customer.fullName || "Customer"}
                </h3>

                <p>
                  {customer.address || "Address not available"}
                </p>

                <p>
                  {[customer.city, customer.state]
                    .filter(Boolean)
                    .join(", ")}

                  {customer.pincode
                    ? ` - ${customer.pincode}`
                    : ""}
                </p>

                <p>
                  Phone: {customer.phone || "Not available"}
                </p>

                <p>
                  Email: {customer.email || "Not available"}
                </p>
              </div>
            </div>

          </div>

          {/* Sidebar */}
          <div className="order-details-sidebar">

            {/* Payment Details */}
            <div className="details-card">
              <h2>
                <CreditCard size={21} />
                Payment Details
              </h2>

              <div className="payment-detail-row">
                <span>Payment Method</span>

                <strong>
                  {order.paymentMethod || "Not specified"}
                </strong>
              </div>

              <div className="payment-detail-row">
                <span>Payment Status</span>

                <strong
                  className={
                    codPayment
                      ? "payment-pending"
                      : "payment-success"
                  }
                >
                  {codPayment
                    ? "Pay on Delivery"
                    : "Demo Payment"}
                </strong>
              </div>

              <div className="payment-detail-row total-row">
                <span>Total Amount</span>

                <strong>
                  ₹{formatPrice(order.totalAmount)}
                </strong>
              </div>
            </div>

            {/* Order Progress */}
            <div className="details-card order-progress-card">
              <h2>
                <Truck size={21} />
                Order Status
              </h2>

              {isCancelled ? (
                <div className="progress-step cancelled-step">
                  <XCircle size={22} />

                  <div>
                    <h4>Order Cancelled</h4>
                    <p>
                      This order has been cancelled.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="progress-step">
                    <CheckCircle size={22} />

                    <div>
                      <h4>Order Confirmed</h4>
                      <p>
                        Your order has been placed successfully.
                      </p>
                    </div>
                  </div>

                  <div
                    className={`progress-step ${
                      isDelivered ? "" : "pending-step"
                    }`}
                  >
                    {isDelivered ? (
                      <CheckCircle size={22} />
                    ) : (
                      <Clock size={22} />
                    )}

                    <div>
                      <h4>
                        {isDelivered
                          ? "Order Delivered"
                          : "Delivery Pending"}
                      </h4>

                      <p>
                        {isDelivered
                          ? "Your order has been delivered successfully."
                          : "Your order is waiting for delivery."}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="order-details-footer">
          <CalendarDays size={19} />
          Thank you for shopping with BuyNow!
        </div>

      </div>
    </div>
  );
};

export default OrderDetails;