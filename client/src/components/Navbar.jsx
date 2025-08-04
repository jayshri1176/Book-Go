// Navbar.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/packages", label: "Packages" },
  { to: "/contact", label: "Contact" },
  { to: "/signin", label: "Sign In" },
  { to: "/register", label: "Register" },
];

const Navbar = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <nav className="navbar">
      <div className="logo">
        <span role="img" aria-label="plane" className="logo-icon">
          ✈️
        </span>
        <span className="logo-text">BookAndGo</span>
      </div>

      <ul className="nav-list">
        {links.map(({ to, label }, idx) => (
          <li
            key={to}
            className="nav-item"
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
          >
            <NavLink
              to={to}
              end
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""} ${
                  hovered === idx ? "hovered" : ""
                }`
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
