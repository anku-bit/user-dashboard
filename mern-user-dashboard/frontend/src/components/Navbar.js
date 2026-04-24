import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const { pathname } = useLocation();
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="nav-logo">
          <span className="logo-icon">⬡</span>
          <span className="logo-text">UserFlow</span>
        </div>
      </div>
      <div className="nav-links">
        <Link to="/" className={`nav-link ${pathname === '/' ? 'active' : ''}`}>Dashboard</Link>
        <Link to="/add-user" className={`nav-link ${pathname === '/add-user' ? 'active' : ''}`}>Add User</Link>
      </div>
      <div className="nav-right">
        <div className="nav-avatar">AV</div>
        <span className="nav-username">Ankush verma</span>
      </div>
    </nav>
  );
}

export default Navbar;
