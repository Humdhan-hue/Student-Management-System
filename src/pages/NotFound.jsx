import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileQuestion, Home, Users, ArrowLeft } from 'lucide-react';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '32px 16px'
      }}
    >
      <div
        style={{
          maxWidth: '520px',
          width: '100%',
          backgroundColor: 'var(--bg-surface)',
          padding: '48px 32px',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-primary-light)',
            color: 'var(--color-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            fontSize: '2rem',
            fontWeight: 800
          }}
        >
          <FileQuestion size={40} />
        </div>

        <div
          style={{
            fontSize: '4.5rem',
            fontWeight: 800,
            lineHeight: 1,
            color: 'var(--color-primary)',
            letterSpacing: '-2px',
            marginBottom: '12px'
          }}
        >
          404
        </div>

        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '8px', color: 'var(--text-primary)' }}>
          Page Not Found
        </h2>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '28px' }}>
          The page or student resource you are trying to reach does not exist or may have been moved.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary" onClick={() => navigate(-1)}>
            <ArrowLeft size={16} />
            Go Back
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/students')}>
            <Users size={16} />
            View Students
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            <Home size={16} />
            Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
export default NotFound;
