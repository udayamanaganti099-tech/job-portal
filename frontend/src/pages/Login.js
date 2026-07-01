import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../api';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [role, setRole] = useState('jobseeker'); // Role selection
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await loginUser(form);
      
      // Separate Login logic: Validate role
      if (data.role !== role) {
        setError(`This account is registered as a ${data.role}. Please use the ${data.role.charAt(0).toUpperCase() + data.role.slice(1)} Login.`);
        return;
      }

      login(data);
      navigate(data.role === 'recruiter' ? '/my-jobs' : '/jobs');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-orb" />
      </div>
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header" style={{ marginBottom: 20 }}>
            <Link to="/" className="auth-logo">work<span className="logo-dot">.</span>find</Link>
            <h1 className="auth-title">Welcome back</h1>
            <p className="auth-subtitle">Sign in as a {role === 'recruiter' ? 'Recruiter' : 'Jobseeker'}</p>
          </div>

          <div className="role-selector" style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
            <button 
              className={`role-btn ${role === 'jobseeker' ? 'active' : ''}`} 
              onClick={() => { setRole('jobseeker'); setError(''); }}
              style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: role === 'jobseeker' ? 'var(--accent)' : 'transparent', color: role === 'jobseeker' ? '#fff' : 'var(--text-muted)', cursor: 'pointer', fontWeight: 600 }}
            >
              Jobseeker
            </button>
            <button 
              className={`role-btn ${role === 'recruiter' ? 'active' : ''}`} 
              onClick={() => { setRole('recruiter'); setError(''); }}
              style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: role === 'recruiter' ? 'var(--accent)' : 'transparent', color: role === 'recruiter' ? '#fff' : 'var(--text-muted)', cursor: 'pointer', fontWeight: 600 }}
            >
              Recruiter
            </button>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                className="form-input"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                className="form-input"
                type="password"
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-full btn-lg"
              disabled={loading}
              style={{ marginTop: 8 }}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?{' '}
            <Link to="/signup" className="auth-link">Create one →</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
