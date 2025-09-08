import React from "react";
import { Link } from "react-router-dom";
import './navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li>
          <Link to="/register" className="nav-link">Register</Link>
        </li>
        <li >
          <Link to="/login" className="nav-link">Login</Link>
        </li>
        <li >
          <Link to="/gallery" className="nav-link">Galleryimages</Link>
        </li>
        
      </ul>
    </nav>
  );
};

export default Navbar;
