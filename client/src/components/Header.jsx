
import { NavLink } from "react-router";

function Header() {
  return (
    <header>
      <h1>My Deck Collection</h1>

      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/add">Add Item</NavLink>
      </nav>
    </header>
  );
}

export default Header;
