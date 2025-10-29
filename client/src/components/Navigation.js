import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navigation = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-content">
          <div>
            <h2 style={{ margin: 0, color: '#4F46E5' }}>VC Platform</h2>
          </div>
          <ul className="nav-links">
            <li>
              <Link to="/" className={isActive('/')}>
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/deals" className={isActive('/deals')}>
                Deals
              </Link>
            </li>
            <li>
              <Link to="/portfolio" className={isActive('/portfolio')}>
                Portfolio
              </Link>
            </li>
            <li>
              <Link to="/investors" className={isActive('/investors')}>
                Investors
              </Link>
            </li>
          </ul>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: '#6B7280' }}>{user?.name}</span>
            <button onClick={logout} className="btn btn-secondary">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
