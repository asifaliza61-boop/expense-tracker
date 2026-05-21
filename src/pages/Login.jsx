import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExpenseContext } from '../context/ExpenseContext';
import { Wallet, LogIn, Mail, Lock } from 'lucide-react';

export default function Login() {
  const { login, user } = useContext(ExpenseContext);
  const navigate = useNavigate();

  // If user is already logged in, redirect them
  React.useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const tempErrors = {};
    if (!email) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    // Call Context login
    login(email, password);
    navigate('/');
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        width: '100%',
        backgroundColor: 'var(--bg-primary)',
        padding: '20px'
      }}
    >
      <div
        className="panel"
        style={{
          width: '420px',
          maxWidth: '100%',
          padding: 'var(--spacing-xl) var(--spacing-lg)',
          boxShadow: 'var(--shadow-lg)',
          borderRadius: 'var(--border-radius-lg)',
          textAlign: 'center'
        }}
      >
        {/* Brand Logo */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: 'var(--spacing-md)'
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              backgroundColor: 'var(--accent-violet)',
              borderRadius: 'var(--border-radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-white)'
            }}
          >
            <Wallet size={22} />
          </div>
          <span
            style={{
              fontSize: '1.5rem',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              textTransform: 'uppercase'
            }}
          >
            Tracker<span style={{ color: 'var(--accent-violet)' }}>.</span>
          </span>
        </div>

        <h2 style={{ marginBottom: '6px' }}>Sign In</h2>
        <p style={{ fontSize: '0.85rem', marginBottom: 'var(--spacing-lg)' }}>
          Welcome back. Enter your credentials to access your financials.
        </p>

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          {/* Email input */}
          <div className="form-group" style={{ position: 'relative' }}>
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail
                size={16}
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              />
              <input
                type="text"
                placeholder="e.g. user@domain.com"
                className={`input-control ${errors.email ? 'error' : ''}`}
                style={{ paddingLeft: '38px' }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {errors.email && <div className="form-error-msg">{errors.email}</div>}
          </div>

          {/* Password input */}
          <div className="form-group" style={{ position: 'relative', marginTop: 'var(--spacing-sm)' }}>
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={16}
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              />
              <input
                type="password"
                placeholder="••••••••"
                className={`input-control ${errors.password ? 'error' : ''}`}
                style={{ paddingLeft: '38px' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {errors.password && <div className="form-error-msg">{errors.password}</div>}
          </div>

          <div
            style={{
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              marginBottom: 'var(--spacing-md)',
              textAlign: 'right',
              marginTop: '-4px'
            }}
          >
            Mock Auth: Enter any email & password
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '12px', marginTop: 'var(--spacing-xs)' }}
          >
            <LogIn size={18} />
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
