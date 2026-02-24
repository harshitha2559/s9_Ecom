import "../styles/hero.css";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Discover Your <br /> Perfect Style
        </h1>
        <p>
          Premium collections with soft aesthetics & timeless designs
        </p>

        <button onClick={() => navigate("/login")}>
          Explore Collections
        </button>
      </div>
    </section>
  );
}
