import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
import "../styles/cart.css";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useContext(ShopContext);
  const navigate = useNavigate();

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const delivery = subtotal > 0 ? 5 : 0;
  const total = subtotal + delivery;

  return (
    <div className="cart-wrapper">
      <div className="cart-container">
        
        {/* HEADER */}
        <div className="cart-header">
          <h2>Your Cart 🛍</h2>
          <span>{cart.length} items</span>
        </div>

        {/* CART ITEMS */}
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-card" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div className="cart-info">
                <h4>{item.title.slice(0, 35)}...</h4>
                <p className="category">{item.category}</p>

                <div className="bottom-row">
                  <span className="price">${item.price}</span>

                  <div className="qty-box">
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
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* SUMMARY */}
        <div className="summary-card">
          <div className="row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="row">
            <span>Delivery</span>
            <span>${delivery.toFixed(2)}</span>
          </div>

          <div className="row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button
            className="checkout-btn"
            onClick={() => navigate("/address")}
          >
            Proceed to Checkout →
          </button>
        </div>
      </div>
    </div>
  );
}
