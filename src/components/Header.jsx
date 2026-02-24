import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header style={styles.header}>
      <h2 style={styles.logo} onClick={() => navigate("/")}>
        Svamoha
      </h2>

      <input
        style={styles.search}
        placeholder="Search for products, brands & more"
      />

      <div style={styles.actions}>
        <span onClick={() => navigate("/login")}>Login</span>
        <span onClick={() => navigate("/cart")}>🛒</span>
      </div>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 60px",
    background: "white",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    color: "#8b5cf6",
    cursor: "pointer",
  },
  search: {
    width: "40%",
    padding: "12px 18px",
    borderRadius: "30px",
    border: "1px solid #e5e7eb",
    background: "#fafafb",
  },
  actions: {
    display: "flex",
    gap: "20px",
    cursor: "pointer",
  },
};
