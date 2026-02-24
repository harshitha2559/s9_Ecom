import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import "../styles/products.css";

export default function ProductList() {
  const { category } = useParams();
  const navigate = useNavigate();
  const { addToCart, addToWishlist } = useContext(ShopContext);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Products
  useEffect(() => {
    setLoading(true);

    fetch(`https://fakestoreapi.com/products/category/${category}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, [category]);

  if (loading) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Loading Products...
      </h2>
    );
  }

  return (
    <div className="products-page">
      {/* 🔹 Page Title */}
      <h2 className="products-title">
        {category.toUpperCase()}
      </h2>

      {/* 🔹 Products Grid */}
      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            
            {/* Image */}
            <img
              src={product.image}
              alt={product.title}
              onClick={() => navigate(`/product/${product.id}`)}
            />

            {/* Title */}
            <h4>
              {product.title.length > 40
                ? product.title.substring(0, 40) + "..."
                : product.title}
            </h4>

            {/* Price */}
            <p className="price">${product.price}</p>

            {/* Rating */}
            <p className="rating">
              ⭐ {product.rating?.rate} ({product.rating?.count})
            </p>

            {/* Buttons */}
            <div className="product-buttons">
              
              {/* Add to Cart */}
              <button
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>

              {/* Buy Now */}
              <button
                className="buy-btn"
                onClick={() => {
                  addToCart(product);
                  navigate("/cart");
                }}
              >
                Buy Now
              </button>

              {/* Wishlist */}
              <button
                className="wishlist-btn"
                onClick={() => addToWishlist(product)}
              >
                ❤️
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
