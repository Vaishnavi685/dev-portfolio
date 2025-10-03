import React, { useContext,useState, useEffect  } from "react";

import { ThemeContext } from "../ThemeContext";
import { Link } from "react-router-dom";
import "../styles/navbar.css";   // ✅ Import CSS

const Navbar = () => {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  useEffect(() => {
      // Set dark mode class on body
      document.body.className = darkMode ? "dark" : "light";
    }, [darkMode]);
  

  return (
    <nav className="navbar">
      {/* Logo */}
      <Link to="/" className="logo">
        DevPortfolio
      </Link>

      {/* Links */}
      <div className="nav-links">
        <Link to="/projects">Projects</Link>
        <Link to="/upload">Add Project</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>
      </div>

      {/* Dark/Light Toggle */}
      {/*<button
        onClick={() => setDarkMode(!darkMode)}
        className="toggle-btn"
      >
        {darkMode ? "🌙 Dark" : "☀️ Light"}
      </button>
        */}

      <div className="mode-toggle">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

