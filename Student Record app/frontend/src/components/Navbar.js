import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <h1>📚 Student Records</h1>
        <div className="navbar-links">
          <Link to="/">All Students</Link>
          <Link to="/add">Add Student</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
