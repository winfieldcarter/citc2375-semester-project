
import { Link } from "react-router";

function Header() {
  return (
    <header>
      <h1>My Deck Collection</h1>

      <nav aria-label="Main navigation">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/add">Add Item</Link>
      </nav>
    </header>
  );
}

export default Header;
