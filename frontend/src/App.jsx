
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";

function PlaceholderPage({ title, description }) {
  return (
    <main style={{
      minHeight: "75vh",
      background: "#171717",
      color: "#f5f0e8",
      display: "grid",
      placeContent: "center",
      textAlign: "center",
      padding: "30px"
    }}>
      <p style={{ color: "#c8893b", letterSpacing: "3px" }}>
        MEALMATE
      </p>
      <h1 style={{ fontSize: "42px" }}>{title}</h1>
      <p style={{ color: "#aaa198" }}>{description}</p>
      <Link to="/" style={{ color: "#e1ad66", marginTop: "25px" }}>
        ← Back to Home
      </Link>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/order-confirmation" element={<OrderConfirmation />} />

      <Route path="/about" element={
        <PlaceholderPage title="Our Story" description="Discover the story behind MealMate." />
      } />

      <Route path="/offers" element={
        <PlaceholderPage title="Special Offers" description="Discover our latest offers." />
      } />

      <Route path="/contact" element={
        <PlaceholderPage title="Contact Us" description="We would love to hear from you." />
      } />

      <Route path="/login" element={
        <PlaceholderPage title="Customer Login" description="Sign in using your mobile number and OTP." />
      } />

      <Route path="/verify-otp" element={
        <PlaceholderPage title="Verify OTP" description="Enter the OTP sent to your mobile number." />
      } />

      <Route path="/reservations" element={
        <PlaceholderPage title="Book a Table" description="Reserve your dining experience at MealMate." />
      } />

      <Route path="*" element={
        <PlaceholderPage title="Page Not Found" description="The page you're looking for doesn't exist." />
      } />
    </Routes>
  );
}

export default App;
