export default function Deals() {
  return (
    <section className="section">
      <h2>🔥 Today’s Deals</h2>
      <div className="grid">
        {[1,2,3,4].map(i => (
          <div className="product-card">
            <p>Product {i}</p>
            <p>₹999 <span>-50%</span></p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}
