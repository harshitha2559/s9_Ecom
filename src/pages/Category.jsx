import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import "../styles/category.css";

export default function Category() {
  const navigate = useNavigate();
  const { cart, wishlist } = useContext(ShopContext);

  const categories = [
    {
      name: "Women",
      img: "/women.png",
      key: "women's clothing",
    },
    {
      name: "Men",
      img: "/men.png",
      key: "men's clothing",
    },
    {
      name: "Jewelry",
      img: "/jewelry.png",
      key: "jewelery",
    },
    {
      name: "Electronics",
      img: "/decor.png",
      key: "electronics",
    },
  ];

  return (
    <div className="category-page">

      {/* 🔹 TOP NAV BAR */}
      <div className="top-bar">
        <h2 className="logo" onClick={() => navigate("/")}>
          ShopEasy
        </h2>

        <div className="top-icons">
          <div
            className="cart-icon"
            onClick={() => navigate("/cart")}
          >
            🛒 Cart ({cart.length})
          </div>

          <div
            className="wishlist-icon"
            onClick={() => navigate("/wishlist")}
          >
            ❤️ Wishlist ({wishlist.length})
          </div>
        </div>
      </div>

      {/* 🔹 TITLE */}
      <h2 className="category-title">
        What are you shopping for today?
      </h2>

      {/* 🔹 CATEGORY ICONS */}
      <div className="category-row">
        {categories.map((cat, i) => (
          <div
            className="category-card"
            key={i}
            onClick={() => navigate(`/products/${cat.key}`)}
          >
            <img src={cat.img} alt={cat.name} />
            <p>{cat.name}</p>
          </div>
        ))}
      </div>

      {/* 🔹 PROMO SECTION */}
      <div className="promo-section">
        <div className="promo-text">
          <h1>REST EASY</h1>
          <p>
            This summer, take your outdoor lounging to the next
            level with our stylish selection of garden and
            patio furniture.
          </p>

          <div className="promo-links">
            <span>Garden Furniture</span>
            <span>Garden Seating</span>
          </div>
        </div>

        <div className="promo-image">
          <img src="/decor.png" alt="Promo" />
        </div>
      </div>

    </div>
  );
}
