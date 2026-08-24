import { Link, useNavigate } from "react-router-dom";
import { useState,useContext } from "react";
import "./navbar.css";
import { ThemeContext } from "../ThemeProvider";

function Navbar({cartCount}) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const { dark, setDark } = useContext(ThemeContext);
  const [cartcount,setCartCount]=useState();
  

  function Logout() {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  }

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  return (
    <div className="navbar-container">
      <nav className="navbar">
        <div className="navbar-content">
          <a className="navbar-brand" href="/">
            <span className="brand-text">ShopKart</span>
          </a>
          
          <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            <span className={`hamburger ${menuOpen ? 'active' : ''}`}></span>
          </button>

          <div className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
            <a className="nav-link" href="/">Home</a>
            
            {isLoggedIn && (
              <>
                <a className="nav-link" href="/product">Collection</a>
                <Link className="nav-link" to="/cart">Cart({cartCount})</Link>
                <button className="nav-button" onClick={Logout}>Sign Out</button>
              </>
            )}
            
            {!isLoggedIn && (
              <>
                <a className="nav-link" href="/register">Join</a>
                <a className="nav-link" href="/login">Sign In</a>
              </>
            )}

            <button className="theme-toggle" onClick={()=> setDark(!dark)} aria-label="Toggle theme">
              {dark? "☀ Light":"🌙 Dark"}
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;