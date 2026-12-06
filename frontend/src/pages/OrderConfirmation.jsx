import { Link, Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./OrderConfirmation.css";

function OrderConfirmation() {
  let order = null;

  try {
    order = JSON.parse(localStorage.getItem("mealmate-latest-order"));
  } catch {
    order = null;
  }

  if (!order) {
    return (
      <>
        <Navbar />
        <Navigate to="/menu" replace />
      </>
    );
  }

  return (
    <div className="confirmation-page">
      <Navbar />

      <main className="confirmation-content">
        <div className="confirmation-icon">✓</div>

        <span className="confirmation-eyebrow">THANK YOU FOR CHOOSING MEALMATE</span>

        <h1>YOUR ORDER IS <span>PLACED!</span></h1>

        <p className="confirmation-message">
          We're excited to prepare something delicious for you.
          Your order details are below.
        </p>

        <div className="confirmation-order-card">
          <div className="confirmation-order-top">
            <div>
              <span>ORDER NUMBER</span>
              <strong>{order.orderId}</strong>
            </div>
            <span className="confirmation-status">{order.status}</span>
          </div>

          <div className="confirmation-divider" />

          <div className="confirmation-details">
            <div>
              <span>ORDER TYPE</span>
              <strong>{order.orderType === "delivery" ? "Home Delivery" : "Takeaway"}</strong>
            </div>

            <div>
              <span>PAYMENT METHOD</span>
              <strong>{order.paymentMethod === "cod" ? "Cash on Delivery / Pickup" : "Online Payment (Demo)"}</strong>
            </div>

            <div>
              <span>CUSTOMER</span>
              <strong>{order.customer.name}</strong>
            </div>

            <div>
              <span>MOBILE NUMBER</span>
              <strong>{order.customer.phone}</strong>
            </div>
          </div>

          <div className="confirmation-divider" />

          <h3>ORDER ITEMS</h3>

          {order.items.map((item) => (
            <div className="confirmation-item" key={item.id}>
              <span>{item.name} × {item.quantity}</span>
              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}

          <div className="confirmation-divider" />

          <div className="confirmation-total">
            <span>TOTAL PAID / PAYABLE</span>
            <strong>₹{order.total}</strong>
          </div>

          {order.paymentMethod === "online" && (
            <p className="confirmation-demo-note">
              Demo order only: no online payment was collected.
            </p>
          )}
        </div>

        <div className="confirmation-actions">
          <Link to="/menu" className="confirmation-primary">
            ORDER MORE FOOD ↗
          </Link>

          <Link to="/" className="confirmation-secondary">
            BACK TO HOME
          </Link>
        </div>
      </main>

      <footer className="confirmation-footer">
        GOOD FOOD. GREAT MOMENTS. — MEALMATE
      </footer>
    </div>
  );
}

export default OrderConfirmation;
