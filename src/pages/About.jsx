import React from 'react';
import {
  GraduationCap,
  Layers,
  ShieldCheck,
  Zap,
  HardDrive,
  Code2,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Laptop
} from 'lucide-react';

export const About = () => {
  const techStack = [
    { name: 'React 18', role: 'Component Framework', icon: <Code2 size={20} color="#3b82f6" /> },
    { name: 'Vite 6', role: 'Next Gen Frontend Tooling', icon: <Zap size={20} color="#f59e0b" /> },
    { name: 'React Router DOM', role: 'Client-Side Dynamic Routing', icon: <Layers size={20} color="#8b5cf6" /> },
    { name: 'Lucide React', role: 'Modern UI Icons', icon: <Sparkles size={20} color="#ec4899" /> },
    { name: 'CSS3 Design System', role: 'Custom Variables & SaaS Theme', icon: <Laptop size={20} color="#06b6d4" /> },
    { name: 'HTML5 LocalStorage', role: 'Client-Side Persistence Engine', icon: <HardDrive size={20} color="#10b981" /> }
  ];

  const features = [
    'Complete student CRUD lifecycle: Create, Read, Update, and Delete records',
    'Real-time search across names, emails, departments, and registration numbers',
    'Multi-facet filters for department, academic year, and active enrollment status',
    'Unique registration number validation preventing duplicate identity assignments',
    'Standardized 10-point CGPA grading scale with performance classification',
    'Interactive dashboard statistics with department distribution and gender ratios',
    'CSV report generation for full roster and filtered student selections',
    'Seamless Light & Dark theme toggle with persistent user preference',
    'Resilient React ErrorBoundary with graceful recovery actions',
    'Zero backend requirement: works completely offline in your browser'
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      {/* Hero */}
      <div
        className="card"
        style={{
          padding: '40px 32px',
          marginBottom: '28px',
          background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.08), rgba(99, 102, 241, 0.08))',
          borderColor: 'var(--color-primary-border)',
          textAlign: 'center'
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #2563eb, #6366f1)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 18px',
            boxShadow: '0 8px 16px rgba(37, 99, 235, 0.3)'
          }}
        >
          <GraduationCap size={36} />
        </div>

        <h1 style={{ fontSize: '2.25rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: '10px' }}>
          EduPulse Student Management System
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '640px', margin: '0 auto', lineHeight: 1.6 }}>
          A modern, high-performance web application designed for academic institutions to administer student records, monitor enrollments, and analyze departmental statistics with zero backend latency.
        </p>
      </div>

      {/* Purpose & Highlights */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '28px' }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Project Purpose</h3>
          </div>
          <div className="card-body">
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.925rem' }}>
              Academic administration requires reliable, accessible tools that streamline routine tasks: student onboarding, status tracking, demographic analysis, and profile maintenance.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.925rem', marginTop: '12px' }}>
              EduPulse delivers an enterprise-grade administrative cockpit powered by React and modern browser persistence, providing instantaneous operations with clean visual aesthetics.
            </p>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Key Capabilities</h3>
          </div>
          <div className="card-body">
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {features.slice(0, 5).map((f, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.875rem' }}>
                  <CheckCircle2 size={16} color="var(--color-success)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Technologies Used */}
      <div className="card" style={{ marginBottom: '28px' }}>
        <div className="card-header">
          <div>
            <h3 className="card-title">Technology Stack</h3>
            <p className="card-subtitle">Engineered with high standards of modern web technology</p>
          </div>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {techStack.map((tech) => (
              <div
                key={tech.name}
                style={{
                  padding: '16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--bg-surface)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  {tech.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '0.925rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {tech.name}
                  </h4>
                  <p style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>
                    {tech.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Complete Feature Checklist */}
      <div className="card" style={{ marginBottom: '28px' }}>
        <div className="card-header">
          <h3 className="card-title">Comprehensive System Feature Matrix</h3>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '12px' }}>
            {features.map((feature, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  fontSize: '0.875rem',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-primary)'
                }}
              >
                <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span style={{ color: 'var(--text-primary)' }}>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Developer Card */}
      <div
        className="card"
        style={{
          padding: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          borderLeft: '4px solid var(--color-primary)'
        }}
      >
        <div>
          <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            EduPulse v1.2.0 • Production Build
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Engineered with React, Vite, and modern CSS for optimal speed and reliability.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: '999px',
              backgroundColor: 'var(--color-success-light)',
              color: 'var(--color-success-text)',
              fontSize: '0.8rem',
              fontWeight: 700
            }}
          >
            System Health: 100% OK
          </span>
        </div>
      </div>
    </div>
  );
};
export default About;
