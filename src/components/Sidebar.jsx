import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  GraduationCap,
  Info,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

export const Sidebar = ({
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
  studentCount = 10,
  onOpenSettings
}) => {
  const navItems = [
    {
      to: '/',
      label: 'Dashboard',
      icon: <LayoutDashboard size={20} className="nav-item-icon" />
    },
    {
      to: '/students',
      label: 'Students',
      icon: <GraduationCap size={20} className="nav-item-icon" />,
      badge: studentCount
    },
    {
      to: '/about',
      label: 'About System',
      icon: <Info size={20} className="nav-item-icon" />
    }
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && <div className="sidebar-overlay" onClick={onCloseMobile} />}

      <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <NavLink to="/" className="brand-container" onClick={onCloseMobile}>
            <div className="brand-icon-wrapper">
              <GraduationCap size={24} />
            </div>
            {!isCollapsed && (
              <span className="brand-name">
                Edu<span>Pulse</span>
              </span>
            )}
          </NavLink>

          <button
            onClick={onToggleCollapse}
            className="nav-icon-btn"
            style={{ width: '32px', height: '32px' }}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <nav className="sidebar-nav">
          {!isCollapsed && <div className="nav-section-title">Navigation</div>}

          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={onCloseMobile}
              title={isCollapsed ? item.label : undefined}
            >
              {item.icon}
              {!isCollapsed && (
                <>
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="nav-item-badge">{item.badge}</span>
                  )}
                </>
              )}
            </NavLink>
          ))}

          {!isCollapsed && <div className="nav-section-title">Preferences</div>}

          <button
            type="button"
            className="nav-link"
            onClick={() => {
              if (onOpenSettings) onOpenSettings();
              onCloseMobile();
            }}
            title={isCollapsed ? 'Settings' : undefined}
          >
            <Settings size={20} className="nav-item-icon" />
            {!isCollapsed && <span>Settings</span>}
          </button>
        </nav>

        {!isCollapsed && (
          <div className="sidebar-footer">
            <div className="sidebar-quick-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '4px' }}>
                <ShieldCheck size={16} color="var(--color-primary)" />
                <span className="quick-card-title">LocalStorage Engine</span>
              </div>
              <p className="quick-card-desc">
                Instant client-side persistence with offline-ready local storage.
              </p>
              <div style={{ fontSize: '0.7rem', color: 'var(--color-primary)', fontWeight: 600 }}>
                v1.2.0 • Production Ready
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};
export default Sidebar;
