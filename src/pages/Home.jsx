import { useNavigate } from "react-router-dom";
import "./../styles/home.css";
import model from "../assets/model.png";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-wrapper">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>

        <ul className="nav-center">
          <li>HOME</li>
          <li onClick={() => navigate("/login")} style={{cursor:"pointer"}}>SHOP</li>
          <li>SALE</li>
          <li>STORE</li>
          <li>CONTACT</li>
        </ul>

        <div className="nav-right">LOGO</div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <img src={model} alt="shopping" />
        </div>

        <div className="hero-right">
          <h1>ONLINE <br /> SHOPPING</h1>
          <h4>LIMITED TIME ONLY</h4>
          <p>
            Enchanted! If you want to use auto-generated text that will actually
            make people love your project even more.
          </p>

          <button onClick={() => navigate("/login")}>SHOP</button>
        </div>
      </section>
    </div>
  );
}
