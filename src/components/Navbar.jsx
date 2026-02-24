import "../styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li>Electronics</li>
        <li>Fashion</li>
        <li>Beauty</li>
        <li>Home & Kitchen</li>
        <li>Mobiles</li>
        <li className="offer">Offers 🔥</li>
      </ul>
    </nav>
  );
}
