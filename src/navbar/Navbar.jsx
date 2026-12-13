import "./Navbar.css";
import { NavLink } from "react-router-dom";
import logo from "../assets/SOLogo4.png";
import { FaCartShopping } from "react-icons/fa6";
function Navbar({ cartCount }) {
  console.log("cart count is", cartCount);
  return (
    <header className="navbar">
      {/* Brand Logo */}
      <NavLink to="/" className="logo">
        <img src={logo} alt="Sahyadri Origins" className="navbar-logo" />
      </NavLink>

      {/* Announcement */}
      <div className="announcement">
        Discover the Best of Sahyadri Origins
        <span> ✨ </span>
        Exclusive Offers on Selected Products!
      </div>

      {/* Navigation Links */}
      <nav className="navbar-links">
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/Products">Products</NavLink>

        <NavLink to="/Cart" className="cart-link" aria-label="Shopping cart">
          <FaCartShopping></FaCartShopping>
          {cartCount > 0 && <span>{cartCount}</span>}
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
