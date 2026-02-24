import { useNavigate } from "react-router-dom";
import "../styles/OrderSuccess.css";

export default function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="success-container">
      <div className="success-card">

        <div className="checkmark-circle">
          ✓
        </div>

        <h1 className="success-title">Order Placed Successfully!</h1>

        <p className="success-text">
          Thank you for shopping with us 💚 <br />
          Your order is being prepared and will be delivered soon.
        </p>

        <button
          className="continue-btn"
          onClick={() => navigate("/")}
        >
          Continue Shopping 🛍️
        </button>

      </div>
    </div>
  );
}
