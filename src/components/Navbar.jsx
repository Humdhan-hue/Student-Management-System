import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  CheckCircle,
  User,
  Shield,
  Clock,
  Sparkles
} from 'lucide-react';

export const Navbar = ({ theme, onToggleTheme, onToggleMobileSidebar, studentCount }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  const notifRef = useRef(null);
  const userRef = useRef(null);

  // Close popovers on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
      if (userRef.current && !userRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/students?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/students');
    }
  };

  const notifications = [
    {
      id: 1,
      title: 'New Student Enrolled',
      desc: 'Sneha Mukherjee registered in Computer Science.',
      time: '10 mins ago',
      unread: true
    },
    {
      id: 2,
      title: 'Academic Term 2024-25',
      desc: 'All registration numbers verified successfully.',
      time: '1 hour ago',
      unread: true
    },
    {
      id: 3,
      title: 'System LocalStorage Synced',
      desc: `${studentCount || 10} records active in local storage.`,
      time: 'Just now',
      unread: false
    }
  ];

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="nav-toggle-btn"
          onClick={onToggleMobileSidebar}
          aria-label="Toggle navigation menu"
        >
          <Menu size={20} />
        </button>

        <form className="navbar-search-wrapper" onSubmit={handleSearchSubmit}>
          <Search size={18} className="navbar-search-icon" />
          <input
            type="text"
            className="navbar-search-input"
            placeholder="Search students by name, reg # or dept..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      </div>

      <div className="navbar-right">
        {/* Light / Dark Mode Toggle */}
        <button
          className="nav-icon-btn"
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <Sun size={20} style={{ color: '#fbbf24' }} />
          ) : (
            <Moon size={20} style={{ color: '#475569' }} />
          )}
        </button>

        {/* Notifications Dropdown */}
        <div style={{ position: 'relative' }} ref={notifRef}>
          <button
            className="nav-icon-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="nav-badge-dot" />
          </button>

          {showNotifications && (
            <div
              style={{
                position: 'absolute',
                top: '48px',
                right: '0',
                width: '320px',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-xl)',
                zIndex: 50,
                overflow: 'hidden',
                animation: 'scaleUp 0.15s ease-out'
              }}
            >
              <div
                style={{
                  padding: '14px 18px',
                  borderBottom: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Bell size={16} color="var(--color-primary)" />
                  <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Notifications</span>
                </div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    backgroundColor: 'var(--color-primary-light)',
                    color: 'var(--color-primary)',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontWeight: 600
                  }}
                >
                  2 new
                </span>
              </div>

              <div style={{ maxHeight: '280px', overflowY: 'auto' }}>
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    style={{
                      padding: '12px 16px',
                      borderBottom: '1px solid var(--border-light)',
                      backgroundColor: n.unread ? 'var(--color-primary-light)' : 'transparent',
                      transition: 'background-color 0.15s'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        {n.title}
                      </span>
                      <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>
                        {n.time}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      {n.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div
                style={{
                  padding: '10px 16px',
                  backgroundColor: 'var(--bg-surface-hover)',
                  textAlign: 'center',
                  fontSize: '0.775rem',
                  fontWeight: 600,
                  color: 'var(--color-primary)',
                  cursor: 'pointer'
                }}
                onClick={() => setShowNotifications(false)}
              >
                Mark all as read
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div style={{ position: 'relative' }} ref={userRef}>
          <div
            className="nav-user-profile"
            onClick={() => setShowUserMenu(!showUserMenu)}
            role="button"
            tabIndex={0}
          >
            <div className="user-avatar">AD</div>
            <div className="user-info">
              <span className="user-name">Dr. A. Sharma</span>
              <span className="user-role">Dean / Admin</span>
            </div>
          </div>

          {showUserMenu && (
            <div
              style={{
                position: 'absolute',
                top: '52px',
                right: '0',
                width: '240px',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-xl)',
                zIndex: 50,
                overflow: 'hidden',
                animation: 'scaleUp 0.15s ease-out'
              }}
            >
              <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)' }}>
                <p style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                  Dr. Arvind Sharma
                </p>
                <p style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>
                  dean.academics@edupulse.edu
                </p>
                <div style={{ marginTop: '8px', display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.725rem', color: 'var(--color-success-text)', backgroundColor: 'var(--color-success-light)', padding: '2px 8px', borderRadius: '12px' }}>
                  <Shield size={12} /> Super Administrator
                </div>
              </div>

              <div style={{ padding: '8px 0' }}>
                <button
                  style={{
                    width: '100%',
                    padding: '10px 16px',
                    textAlign: 'left',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    color: 'var(--text-secondary)'
                  }}
                  onClick={() => {
                    navigate('/about');
                    setShowUserMenu(false);
                  }}
                >
                  <User size={16} /> System About
                </button>
                <button
                  style={{
                    width: '100%',
                    padding: '10px 16px',
                    textAlign: 'left',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    color: 'var(--text-secondary)'
                  }}
                  onClick={() => {
                    navigate('/students');
                    setShowUserMenu(false);
                  }}
                >
                  <Sparkles size={16} /> Manage Records
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
export default Navbar;
