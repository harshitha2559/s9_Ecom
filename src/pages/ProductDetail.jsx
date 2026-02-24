import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div style={styles.page}>
      <img src={product.image} style={styles.img} />

      <div>
        <h2>{product.name}</h2>
        <h3>₹{product.price}</h3>

        <p style={{ margin: "20px 0" }}>
          Premium quality product with soft fabric and elegant design.
        </p>

        <button onClick={() => navigate("/cart")}>
          Add to Cart 🛒
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: 40,
    display: "flex",
    gap: 40,
    alignItems: "center",
  },
  img: {
    width: 350,
    borderRadius: 20,
  },
};
