import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import "./navbar.css";

function Navbar() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check if user is admin
    const partnerStr = localStorage.getItem("partner");
    if (partnerStr) {
      try {
        const partner = JSON.parse(partnerStr);
        setIsAdmin(partner.role === "admin");
      } catch (err) {
        setIsAdmin(false);
      }
    }
  }, []);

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
          {isAdmin && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `nav-link${isActive ? " nav-link-active" : ""}`
              }
            >
              Admin
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
