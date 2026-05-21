/**
 * @file App.jsx
 * @description Main entry point of the Swiss-Minimalist Expense Tracker.
 * Manages high-level HashRouting, central Context providers, and strict
 * route authentication guards (redirects logged-out states to /login).
 */

import React, { useContext } from 'react';
import { HashRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { ExpenseProvider, ExpenseContext } from './context/ExpenseContext';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Analytics from './pages/Analytics';
import Login from './pages/Login';
import { LayoutDashboard, History as HistoryIcon, BarChart3, Wallet, LogOut } from 'lucide-react';

function AppContent() {
  const { user, logout } = useContext(ExpenseContext);

  // Router protection: If not logged in, they can ONLY see the login page!
  if (!user) {
    return (
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    );
  }

  // Extract avatar letter
  const avatarLetter = user.name ? user.name.charAt(0).toUpperCase() : 'U';

  return (
    <Router>
      <div className="app-container">
        {/* Responsive Sidebar Navigation */}
        <aside className="app-sidebar">
          <div className="logo-container">
            <div className="logo-icon">
              <Wallet size={20} />
            </div>
            <span className="logo-text">
              Tracker<span className="logo-dot">.</span>
            </span>
          </div>

          <nav style={{ width: '100%' }}>
            <ul className="nav-links">
              <li>
                <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
                  <LayoutDashboard className="nav-icon" />
                  <span>Dashboard</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/history" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  <HistoryIcon className="nav-icon" />
                  <span>History</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/analytics" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  <BarChart3 className="nav-icon" />
                  <span>Analytics</span>
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Sidebar Footer with Active Profile & Sign Out action */}
          <div className="sidebar-footer">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
              <div className="sidebar-profile">
                <div className="profile-avatar">{avatarLetter}</div>
                <div className="profile-info">
                  <h4 style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '140px' }}>
                    {user.name}
                  </h4>
                  <p style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '140px' }}>
                    {user.email}
                  </p>
                </div>
              </div>
              <button
                className="btn-icon-only"
                style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)' }}
                onClick={logout}
                title="Sign Out"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </aside>

        {/* Main Visual Viewport */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/history" element={<History />} />
            <Route path="/analytics" element={<Analytics />} />
            {/* Redirect any other path to Dashboard */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <ExpenseProvider>
      <AppContent />
    </ExpenseProvider>
  );
}
