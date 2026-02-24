import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Address() {
  const navigate = useNavigate();
  const [address, setAddress] = useState("");

  const handleContinue = () => {
    if (!address.trim()) {
      alert("Please enter your delivery address 🚚");
      return;
    }
    navigate("/payment");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>🚚 Delivery Address</h2>
        <p style={styles.subtitle}>
          Where should we deliver your happiness today?
        </p>

        <textarea
          placeholder="Enter your full address..."
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={styles.textarea}
        />

        <button style={styles.button} onClick={handleContinue}>
          Continue to Payment →
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(12px)",
    padding: "40px",
    borderRadius: "20px",
    width: "90%",
    maxWidth: "450px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
    textAlign: "center",
    color: "white",
  },
  title: {
    marginBottom: "10px",
    fontSize: "24px",
  },
  subtitle: {
    fontSize: "14px",
    marginBottom: "20px",
    opacity: 0.9,
  },
  textarea: {
    width: "100%",
    height: "100px",
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    outline: "none",
    fontSize: "14px",
    resize: "none",
    marginBottom: "20px",
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    background: "white",
    color: "#764ba2",
    fontWeight: "bold",
    fontSize: "15px",
    cursor: "pointer",
    transition: "0.3s ease",
  },
};
