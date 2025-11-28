import React, { useState } from "react";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import "./design/HomePage.css";

function HomePage({ user = {}, onLogout = () => {} }) {
  const [isUserMenuOpen, setUserMenuOpen] = useState(false);
  return (
    <div className="home-page">
      <nav className="navbar">
        <span>Welcome, {user.firstname || user.name || "Guest"}!</span>
        <div className="nav-icons">
          <FaUser className="user-icon" onClick={() => setUserMenuOpen(!isUserMenuOpen)} />
          {isUserMenuOpen && (
            <div className="custom-menu">
              <ul>
                <li>Profile</li>
                <li>News</li>
                <li onClick={onLogout}>Logout</li>
              </ul>
            </div>
          )}
          <FaShoppingCart className="cart-icon" />
        </div>
      </nav>

      <header>
        <h1>Find your next opportunity</h1>
        <p>Go to Dashboard to manage jobs</p>
      </header>
    </div>
  );
}

export default HomePage;
