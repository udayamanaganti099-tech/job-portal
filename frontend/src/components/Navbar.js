import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          work<span className="logo-dot">.</span>find
        </Link>

        <div className="navbar-links">
          <Link to="/" className={isActive('/')}>Home</Link>
          <Link to="/jobs" className={isActive('/jobs')}>Browse Jobs</Link>

          {user ? (
            <div className="nav-user">
              <span className={`user-badge ${user.role}`}>
                {user.role === 'recruiter' ? '🏢 Recruiter' : '👤 Jobseeker'}
              </span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {user.name}
              </span>
              {user.role === 'recruiter' && (
                <>
                  <Link to="/add-job" className={isActive('/add-job')}>Post Job</Link>
                  <Link to="/my-jobs" className={isActive('/my-jobs')}>My Jobs</Link>
                </>
              )}
              {user.role === 'jobseeker' && (
                <Link to="/my-applications" className={isActive('/my-applications')}>
                  My Applications
                </Link>
              )}
              <button className="nav-btn nav-btn-outline" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="nav-user">
              <Link to="/login">
                <button className="nav-btn nav-btn-outline">Login</button>
              </Link>
              <Link to="/signup">
                <button className="nav-btn nav-btn-primary">Sign Up</button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
