import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

export default function Wishlist() {
  const { wishlist } = useContext(ShopContext);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Your Wishlist</h2>

      {wishlist.map((item, index) => (
        <div key={index} style={{ marginBottom: "20px" }}>
          <img src={item.image} width="80" />
          <p>{item.title}</p>
          <p>${item.price}</p>
        </div>
      ))}
    </div>
  );
}
