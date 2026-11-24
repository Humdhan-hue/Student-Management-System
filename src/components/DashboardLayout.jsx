import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { Settings, RefreshCw, X, Check, Database } from 'lucide-react';
import { resetToSampleData } from '../utils/storage';

export const DashboardLayout = ({ theme, onToggleTheme, studentCount, onDataChanged }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to restore the 10 initial sample students? Any custom entries will be reset.')) {
      resetToSampleData();
      if (onDataChanged) onDataChanged();
      showToast('Database reset to sample records successfully.');
      setShowSettingsModal(false);
    }
  };

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 150,
            backgroundColor: '#10b981',
            color: '#ffffff',
            padding: '12px 20px',
            borderRadius: '10px',
            boxShadow: 'var(--shadow-xl)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontWeight: 600,
            fontSize: '0.875rem',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <Check size={18} />
          {toastMessage}
        </div>
      )}

      {/* Sidebar */}
      <Sidebar
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
        studentCount={studentCount}
        onOpenSettings={() => setShowSettingsModal(true)}
      />

      {/* Main Wrapper */}
      <div className="main-wrapper">
        <Navbar
          theme={theme}
          onToggleTheme={onToggleTheme}
          onToggleMobileSidebar={() => setIsMobileOpen(!isMobileOpen)}
          studentCount={studentCount}
        />

        <main className="main-content">
          <Outlet context={{ onDataChanged, studentCount }} />
        </main>
      </div>

      {/* Quick Settings Modal */}
      {showSettingsModal && (
        <div className="modal-backdrop" onClick={() => setShowSettingsModal(false)}>
          <div className="modal-content modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Settings size={20} color="var(--color-primary)" />
                <h3 className="modal-title">System Settings</h3>
              </div>
              <button
                className="modal-close-btn"
                onClick={() => setShowSettingsModal(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '6px' }}>
                  Appearance Theme
                </h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                  Choose your preferred workspace aesthetic.
                </p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    className={`btn ${theme === 'light' ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1 }}
                    onClick={() => onToggleTheme('light')}
                  >
                    Light Mode
                  </button>
                  <button
                    className={`btn ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1 }}
                    onClick={() => onToggleTheme('dark')}
                  >
                    Dark Mode
                  </button>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '6px' }}>
                  Data Management
                </h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                  Reset your LocalStorage back to the original 10 realistic sample students.
                </p>
                <button
                  className="btn btn-secondary"
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                  onClick={handleResetData}
                >
                  <RefreshCw size={16} />
                  Restore 10 Sample Students
                </button>
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <Database size={14} />
                  Storage Key: <code>edupulse_students_data_v1</code>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setShowSettingsModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default DashboardLayout;
