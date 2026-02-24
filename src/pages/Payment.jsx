import { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import "../styles/Payment.css";

export default function Payment() {
  const { cart, totalPrice } = useContext(ShopContext);
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("card");

  const handlePayment = () => {
    alert("Payment Successful 🎉");
    localStorage.removeItem("cart");
    navigate("/order-success");
    window.location.reload();
  };

  if (cart.length === 0) {
    return <h2 className="empty-cart">Your cart is empty 🛒</h2>;
  }

  return (
    <div className="payment-container">
      <div className="payment-card">

        <h2 className="payment-title">Secure Checkout 💳</h2>

        {/* Order Summary */}
        <div className="order-summary">
          <h3>Order Summary</h3>

          {cart.map((item) => (
            <div key={item.id} className="order-item">
              <span>{item.title} × {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}

          <div className="order-total">
            <h3>Total</h3>
            <h3>₹{totalPrice.toFixed(2)}</h3>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="payment-methods">
          <h3>Select Payment Method</h3>

          <label className="method-option">
            <input
              type="radio"
              value="card"
              checked={paymentMethod === "card"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            💳 Credit / Debit Card
          </label>

          <label className="method-option">
            <input
              type="radio"
              value="upi"
              checked={paymentMethod === "upi"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            📲 UPI
          </label>

          <label className="method-option">
            <input
              type="radio"
              value="cod"
              checked={paymentMethod === "cod"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            💵 Cash on Delivery
          </label>
        </div>

        {/* Place Order Button */}
        <button className="place-order-btn" onClick={handlePayment}>
          Place Order 🚀
        </button>

      </div>
    </div>
  );
}
