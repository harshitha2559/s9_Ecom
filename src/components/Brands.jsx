export default function Brands() {
  return (
    <section className="brands">
      {["Apple","Nike","Samsung","Adidas"].map(b => (
        <span key={b}>{b}</span>
      ))}
    </section>
  );
}
