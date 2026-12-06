
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Navbar from "../components/Navbar";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const { cartItems, cartTotal, clearCart } = useCart();

  const [orderType, setOrderType] = useState("delivery");
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    instructions: "",
  });

  const [error, setError] = useState("");

  const deliveryFee = orderType === "delivery" && cartTotal > 0 ? 40 : 0;
  const grandTotal = cartTotal + deliveryFee;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePlaceOrder = (event) => {
    event.preventDefault();
    setError("");

    if (cartItems.length === 0) {
      setError("Your cart is empty. Please add some dishes first.");
      return;
    }

    if (
      !customer.name.trim() ||
      !customer.phone.trim() ||
      !customer.address.trim() ||
      !customer.city.trim() ||
      !customer.pincode.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(customer.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(customer.pincode)) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }

    const order = {
      orderId: `MM${Date.now().toString().slice(-8)}`,
      customer,
      orderType,
      paymentMethod,
      items: cartItems,
      subtotal: cartTotal,
      deliveryFee,
      total: grandTotal,
      status: "Order Placed",
      createdAt: new Date().toISOString(),
    };

    try {
      const previousOrders = JSON.parse(
        localStorage.getItem("mealmate-orders") || "[]"
      );

      localStorage.setItem(
        "mealmate-orders",
        JSON.stringify([order, ...previousOrders])
      );

      localStorage.setItem(
        "mealmate-latest-order",
        JSON.stringify(order)
      );

      clearCart();
      navigate("/order-confirmation");
    } catch {
      setError("Unable to save your order. Please try again.");
    }
  };

  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />
        <div className="checkout-page">
          <div className="checkout-empty">
          <h1>YOUR CART IS EMPTY.</h1>
          <p>Add some delicious dishes before checking out.</p>
          <Link to="/menu">EXPLORE OUR MENU ↗</Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="checkout-page">
      <main className="checkout-container">
        <div className="checkout-heading">
          <span>ALMOST THERE</span>
          <h1>LET'S <strong>CHECKOUT.</strong></h1>
          <p>Just a few details before your MealMate experience begins.</p>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="checkout-layout">
            <div className="checkout-form-column">

              <section className="checkout-card">
                <div className="checkout-card-heading">
                  <span>01</span>
                  <div>
                    <h2>YOUR DETAILS</h2>
                    <p>Tell us who we're preparing this order for.</p>
                  </div>
                </div>

                <div className="checkout-fields">
                  <label>
                    Full Name *
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={customer.name}
                      onChange={handleChange}
                      required
                    />
                  </label>

                  <label>
                    Mobile Number *
                    <input
                      type="tel"
                      name="phone"
                      placeholder="10-digit mobile number"
                      value={customer.phone}
                      onChange={handleChange}
                      maxLength={10}
                      inputMode="numeric"
                      required
                    />
                  </label>
                </div>
              </section>

              <section className="checkout-card">
                <div className="checkout-card-heading">
                  <span>02</span>
                  <div>
                    <h2>HOW WOULD YOU LIKE YOUR ORDER?</h2>
                    <p>Choose how you want to enjoy your food.</p>
                  </div>
                </div>

                <div className="order-type-options">
                  <button
                    type="button"
                    className={orderType === "delivery" ? "choice-card selected" : "choice-card"}
                    onClick={() => setOrderType("delivery")}
                  >
                    <span className="choice-icon">⌂</span>
                    <strong>Home Delivery</strong>
                    <small>Delivered to your door</small>
                  </button>

                  <button
                    type="button"
                    className={orderType === "takeaway" ? "choice-card selected" : "choice-card"}
                    onClick={() => setOrderType("takeaway")}
                  >
                    <span className="choice-icon">▣</span>
                    <strong>Takeaway</strong>
                    <small>Pick up from our restaurant</small>
                  </button>
                </div>

                {orderType === "delivery" ? (
                  <div className="checkout-fields address-fields">
                    <label className="full-width">
                      Delivery Address *
                      <textarea
                        name="address"
                        placeholder="House number, street, area..."
                        value={customer.address}
                        onChange={handleChange}
                        required
                      />
                    </label>

                    <label>
                      City *
                      <input
                        type="text"
                        name="city"
                        placeholder="Your city"
                        value={customer.city}
                        onChange={handleChange}
                        required
                      />
                    </label>

                    <label>
                      PIN Code *
                      <input
                        type="text"
                        name="pincode"
                        placeholder="6-digit PIN code"
                        value={customer.pincode}
                        onChange={handleChange}
                        maxLength={6}
                        inputMode="numeric"
                        required
                      />
                    </label>

                    <label className="full-width">
                      Delivery Instructions
                      <textarea
                        name="instructions"
                        placeholder="Landmark, floor number or other instructions (optional)"
                        value={customer.instructions}
                        onChange={handleChange}
                      />
                    </label>
                  </div>
                ) : (
                  <div className="takeaway-note">
                    <strong>Pickup from MealMate</strong>
                    <p>Your pickup location and collection time will be confirmed by the restaurant.</p>
                  </div>
                )}
              </section>

              <section className="checkout-card">
                <div className="checkout-card-heading">
                  <span>03</span>
                  <div>
                    <h2>PAYMENT METHOD</h2>
                    <p>Choose how you'd like to pay.</p>
                  </div>
                </div>

                <div className="payment-options">
                  <button
                    type="button"
                    className={paymentMethod === "cod" ? "payment-choice selected" : "payment-choice"}
                    onClick={() => setPaymentMethod("cod")}
                  >
                    <span className="payment-radio">{paymentMethod === "cod" ? "●" : ""}</span>
                    <span>
                      <strong>Cash on Delivery</strong>
                      <small>Pay when your order arrives or at pickup.</small>
                    </span>
                  </button>

                  <button
                    type="button"
                    className={paymentMethod === "online" ? "payment-choice selected" : "payment-choice"}
                    onClick={() => setPaymentMethod("online")}
                  >
                    <span className="payment-radio">{paymentMethod === "online" ? "●" : ""}</span>
                    <span>
                      <strong>Online Payment</strong>
                      <small>UPI, cards and other online payment methods.</small>
                    </span>
                  </button>
                </div>

                {paymentMethod === "online" && (
                  <p className="payment-notice">
                    Online payment is not connected yet. This demo will record your selection but will not charge you.
                  </p>
                )}
              </section>

              {error && <div className="checkout-error">{error}</div>}

              <button className="place-order-button" type="submit">
                PLACE ORDER · ₹{grandTotal} ↗
              </button>

              <p className="checkout-disclaimer">
                Demo checkout only. No real payment will be processed.
              </p>
            </div>

            <aside className="checkout-summary">
              <span>YOUR ORDER</span>
              <h2>ORDER SUMMARY.</h2>

              <div className="checkout-summary-items">
                {cartItems.map((item) => (
                  <div className="checkout-summary-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <strong>{item.name}</strong>
                      <small>Qty: {item.quantity}</small>
                    </div>
                    <b>₹{item.price * item.quantity}</b>
                  </div>
                ))}
              </div>

              <div className="checkout-summary-line">
                <span>Subtotal</span>
                <strong>₹{cartTotal}</strong>
              </div>

              <div className="checkout-summary-line">
                <span>Delivery Fee</span>
                <strong>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</strong>
              </div>

              <div className="checkout-summary-total">
                <span>GRAND TOTAL</span>
                <strong>₹{grandTotal}</strong>
              </div>

              <p className="checkout-summary-note">
                {orderType === "delivery"
                  ? "Your food will be delivered to your address."
                  : "You'll collect your order from the restaurant."}
              </p>
            </aside>
          </div>
        </form>
      </main>
      </div>
    </>
  );
}

export default Checkout;
