import { NavLink } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <h1 className="logo">
          <span className="logo-primary">Pack</span>
          <span className="logo-accent">Mitra</span>
        </h1>

        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link${isActive ? " nav-link-active" : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/track"
            className={({ isActive }) =>
              `nav-link${isActive ? " nav-link-active" : ""}`
            }
          >
            Track
          </NavLink>
          <NavLink
            to="/partner/login"
            className={({ isActive }) =>
              `nav-link${isActive ? " nav-link-active" : ""}`
            }
          >
            Partner Login
          </NavLink>
          {/* Admin link is intentionally hidden from the public navbar.
              You can still access /admin directly in the browser. */}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
