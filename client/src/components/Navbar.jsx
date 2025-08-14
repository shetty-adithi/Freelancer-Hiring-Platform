import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'white' }}>
        FreelanceHub
      </div>
      <div>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/jobpost">Post Job</Link>
      </div>
    </nav>
  );
};

export default Navbar;
