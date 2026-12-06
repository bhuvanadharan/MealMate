
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Navbar from "../components/Navbar";
import "./Cart.css";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
  } = useCart();

  const deliveryFee = cartItems.length > 0 ? 40 : 0;
  const grandTotal = cartTotal + deliveryFee;

  return (
    <>
      <Navbar />

      <main className="cart-page">
        <div className="cart-container">
          <Link to="/menu" className="cart-back-link">
            ← Continue Shopping
          </Link>

          <h1>Your Cart</h1>
          <p className="cart-subtitle">
            Your favourite flavours, ready to go.
          </p>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <h2>Your cart is empty</h2>
              <p>Looks like you haven't added anything yet.</p>
              <Link to="/menu" className="cart-primary-button">
                Explore Our Menu
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <section className="cart-items">
                {cartItems.map((item) => (
                  <article className="cart-item" key={item.id}>
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src =
                          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400";
                      }}
                    />

                    <div className="cart-item-details">
                      <h3>{item.name}</h3>
                      <p>₹{item.price}</p>

                      <div className="cart-quantity">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      className="cart-remove"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </article>
                ))}

                <button className="cart-clear" onClick={clearCart}>
                  Clear Cart
                </button>
              </section>

              <aside className="cart-summary">
                <h2>Order Summary</h2>

                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span>₹{cartTotal}</span>
                </div>

                <div className="cart-summary-row">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>

                <div className="cart-summary-total">
                  <span>Total</span>
                  <strong>₹{grandTotal}</strong>
                </div>

                <Link to="/checkout" className="cart-primary-button">
                  Proceed to Checkout
                </Link>
              </aside>
            </div>
          )}
        </div>
      </main>
    </>
  );
}

export default Cart;
