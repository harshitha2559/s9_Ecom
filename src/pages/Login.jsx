import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    // simulate login delay
    setTimeout(() => {
      setLoading(false);
      navigate("/category");
    }, 1500);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Welcome Back ✨</h2>
        <p>Login to continue shopping</p>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <input type="email" required />
            <label>Email</label>
          </div>

          <div className="input-group">
            <input type="password" required />
            <label>Password</label>
          </div>

          <button className="login-btn" disabled={loading}>
            {loading ? <span className="spinner"></span> : "Login"}
          </button>
        </form>

        <span className="divider">or</span>

        <button className="guest-btn" onClick={() => navigate("/category")}>
          Continue as Guest →
        </button>
      </div>
    </div>
  );
}