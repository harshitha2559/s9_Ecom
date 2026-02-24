export default function CategoryNav() {
  const cats = [
    "Electronics",
    "Fashion",
    "Beauty",
    "Home & Kitchen",
    "Mobiles",
    "Offers 🔥"
  ];

  return (
    <nav className="category-nav">
      {cats.map(c => <span key={c}>{c}</span>)}
    </nav>
  );
}
