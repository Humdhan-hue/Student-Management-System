import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import {
  ArrowLeft,
  Edit2,
  Trash2,
  Mail,
  Phone,
  MapPin,
  Calendar,
  GraduationCap,
  Award,
  User,
  ShieldCheck,
  AlertTriangle,
  Building2,
  Clock,
  Compass,
  Globe,
  Hash,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { getStudentById, updateStudent, deleteStudent } from '../utils/storage';
import StudentModal from '../components/StudentModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';

export const StudentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const outletCtx = useOutletContext() || {};

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    const found = getStudentById(id);
    setStudent(found);
    setLoading(false);
  }, [id, outletCtx.studentCount]);

  const handleUpdate = (updatedData) => {
    try {
      const saved = updateStudent(id, updatedData);
      setStudent(saved);
      if (outletCtx.onDataChanged) outletCtx.onDataChanged();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = () => {
    try {
      deleteStudent(id);
      if (outletCtx.onDataChanged) outletCtx.onDataChanged();
      navigate('/students');
    } catch (err) {
      alert(err.message);
    }
  };

  // Avatar gradient helper
  const getAvatarGradient = (name = '') => {
    const charCode = name.charCodeAt(0) || 65;
    const gradients = [
      'linear-gradient(135deg, #2563eb, #3b82f6)',
      'linear-gradient(135deg, #10b981, #059669)',
      'linear-gradient(135deg, #f59e0b, #d97706)',
      'linear-gradient(135deg, #8b5cf6, #6d28d9)',
      'linear-gradient(135deg, #ec4899, #be185d)',
      'linear-gradient(135deg, #06b6d4, #0e7490)'
    ];
    return gradients[charCode % gradients.length];
  };

  // Calculate age from DOB
  const calculateAge = (dobString) => {
    if (!dobString) return 'N/A';
    const birthDate = new Date(dobString);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age > 0 ? `${age} years old` : 'N/A';
  };

  // CGPA classification helper
  const getCgpaStatus = (cgpaStr) => {
    const val = parseFloat(cgpaStr) || 0;
    if (val >= 9.0) return { label: 'Outstanding (Grade O)', color: '#10b981', bg: 'var(--color-success-light)' };
    if (val >= 8.0) return { label: 'Excellent (Grade A+)', color: '#2563eb', bg: 'var(--color-primary-light)' };
    if (val >= 7.0) return { label: 'Very Good (Grade A)', color: '#6366f1', bg: 'var(--color-indigo-light)' };
    if (val >= 6.0) return { label: 'Good (Grade B+)', color: '#f59e0b', bg: 'var(--color-warning-light)' };
    return { label: 'Satisfactory', color: '#64748b', bg: 'var(--bg-surface-hover)' };
  };

  // If student is not found
  if (!loading && !student) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-warning-light)',
            color: 'var(--color-warning)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px auto'
          }}
        >
          <AlertTriangle size={32} />
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '8px' }}>
          Student Not Found
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '420px', margin: '0 auto 24px' }}>
          No student record exists with the identifier "<strong>{id}</strong>". It may have been deleted or the link is invalid.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
          <button className="btn btn-secondary" onClick={() => navigate('/students')}>
            <ArrowLeft size={16} />
            Back to Student List
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
        Loading student profile...
      </div>
    );
  }

  const initials = student.fullName
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const cgpaValue = student.gpa || '8.75';
  const cgpaNumeric = parseFloat(cgpaValue) || 8.75;
  const cgpaStatus = getCgpaStatus(cgpaValue);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Back button */}
      <div style={{ marginBottom: '18px' }}>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => navigate('/students')}
          style={{ gap: '6px' }}
        >
          <ArrowLeft size={16} />
          Back to Students Directory
        </button>
      </div>

      {/* 1. COMPACT, MODERN STUDENT PROFILE HEADER (NO OVERSIZED GRADIENT BANNER) */}
      <div
        className="card"
        style={{
          marginBottom: '24px',
          padding: '24px 28px',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px'
          }}
        >
          {/* Left: Avatar + Details */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: '1 1 340px' }}>
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: 'var(--radius-lg)',
                background: getAvatarGradient(student.fullName),
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.75rem',
                fontWeight: 800,
                letterSpacing: '1px',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
                flexShrink: 0
              }}
            >
              {initials}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                  {student.fullName}
                </h1>
                <span
                  className={`status-pill ${
                    student.status === 'Active' ? 'active' : 'inactive'
                  }`}
                  style={{ fontSize: '0.75rem', padding: '3px 10px' }}
                >
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      backgroundColor: student.status === 'Active' ? '#10b981' : '#ef4444'
                    }}
                  />
                  {student.status}
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  color: 'var(--text-secondary)',
                  fontSize: '0.85rem',
                  flexWrap: 'wrap'
                }}
              >
                <span
                  style={{
                    backgroundColor: 'var(--color-primary-light)',
                    color: 'var(--color-primary)',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    letterSpacing: '0.3px'
                  }}
                >
                  {student.registrationNumber}
                </span>
                <span style={{ color: 'var(--border-strong)' }}>•</span>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                  {student.department}
                </span>
                <span style={{ color: 'var(--border-strong)' }}>•</span>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {student.academicYear}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
            <button
              className="btn btn-secondary"
              onClick={() => setIsEditModalOpen(true)}
              style={{ padding: '8px 16px', fontSize: '0.875rem' }}
            >
              <Edit2 size={16} />
              Edit Profile
            </button>
            <button
              className="btn btn-danger-outline"
              onClick={() => setIsDeleteModalOpen(true)}
              style={{ padding: '8px 16px', fontSize: '0.875rem' }}
            >
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* THREE STRUCTURED CONTENT CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
        {/* 2. ACADEMIC INFORMATION CARD */}
        <div className="card">
          <div className="card-header" style={{ padding: '16px 22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--color-primary-light)',
                  color: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="card-title" style={{ fontSize: '1.05rem' }}>Academic Information</h3>
                <p className="card-subtitle">Enrollment and curricular performance</p>
              </div>
            </div>
          </div>

          <div className="card-body" style={{ padding: '22px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Department */}
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Building2 size={18} color="var(--color-primary)" />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    Department / Major
                  </span>
                </div>
                <span style={{ fontSize: '0.925rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {student.department}
                </span>
              </div>

              {/* Academic Year */}
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Clock size={18} color="var(--color-indigo)" />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    Current Academic Year
                  </span>
                </div>
                <span
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: 'var(--color-indigo)',
                    backgroundColor: 'var(--color-indigo-light)',
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-full)'
                  }}
                >
                  {student.academicYear}
                </span>
              </div>

              {/* CGPA (0 - 10 Scale) */}
              <div
                style={{
                  padding: '16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Award size={18} color="var(--color-warning)" />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                      Cumulative CGPA (0 – 10 Scale)
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: '12px',
                      backgroundColor: cgpaStatus.bg,
                      color: cgpaStatus.color
                    }}
                  >
                    {cgpaStatus.label}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                  <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-primary)', lineHeight: 1 }}>
                    {cgpaValue}
                  </span>
                  <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                    / 10.00
                  </span>
                </div>

                {/* Visual Progress Bar on 10-point Scale */}
                <div
                  style={{
                    width: '100%',
                    height: '8px',
                    backgroundColor: 'var(--border-color)',
                    borderRadius: '999px',
                    overflow: 'hidden'
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${Math.min(100, Math.max(0, (cgpaNumeric / 10) * 100))}%`,
                      background: 'linear-gradient(90deg, #2563eb, #10b981)',
                      borderRadius: '999px',
                      transition: 'width 0.4s ease-out'
                    }}
                  />
                </div>
              </div>

              {/* Admission Date */}
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Calendar size={18} color="var(--color-info)" />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    Admission Date
                  </span>
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {student.admissionDate || 'August 2024'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. PERSONAL INFORMATION CARD */}
        <div className="card">
          <div className="card-header" style={{ padding: '16px 22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--color-indigo-light)',
                  color: 'var(--color-indigo)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <User size={20} />
              </div>
              <div>
                <h3 className="card-title" style={{ fontSize: '1.05rem' }}>Personal Information</h3>
                <p className="card-subtitle">Identity and verified credentials</p>
              </div>
            </div>
          </div>

          <div className="card-body" style={{ padding: '22px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Date of Birth */}
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Date of Birth
                </span>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {student.dateOfBirth} <small style={{ fontWeight: 500, color: 'var(--text-muted)' }}>({calculateAge(student.dateOfBirth)})</small>
                </span>
              </div>

              {/* Gender */}
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Gender
                </span>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {student.gender}
                </span>
              </div>

              {/* Email Address */}
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px'
                }}
              >
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, flexShrink: 0 }}>
                  Email Address
                </span>
                <a
                  href={`mailto:${student.email}`}
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: 'var(--color-primary)',
                    wordBreak: 'break-all',
                    textAlign: 'right'
                  }}
                >
                  {student.email}
                </a>
              </div>

              {/* Phone Number */}
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Phone Number
                </span>
                <a
                  href={`tel:${student.phoneNumber}`}
                  style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}
                >
                  {student.phoneNumber}
                </a>
              </div>

              {/* Student ID */}
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Student ID
                </span>
                <code
                  style={{
                    fontSize: '0.825rem',
                    color: 'var(--text-muted)',
                    backgroundColor: 'var(--bg-surface)',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    border: '1px solid var(--border-color)',
                    fontFamily: 'monospace'
                  }}
                >
                  {student.id}
                </code>
              </div>
            </div>
          </div>
        </div>

        {/* 4. CONTACT & RESIDENCE CARD */}
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <div className="card-header" style={{ padding: '16px 22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--color-success-light)',
                  color: 'var(--color-success)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="card-title" style={{ fontSize: '1.05rem' }}>Contact & Residence</h3>
                <p className="card-subtitle">Residential location and address breakdown</p>
              </div>
            </div>
          </div>

          <div className="card-body" style={{ padding: '22px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              {/* Street Address (spans 2 on larger screens) */}
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  gridColumn: 'span 2',
                  minWidth: '260px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <MapPin size={15} color="var(--color-primary)" />
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Street Address
                  </span>
                </div>
                <p style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.4 }}>
                  {student.address || 'Not specified'}
                </p>
              </div>

              {/* City */}
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <Building2 size={15} color="var(--color-indigo)" />
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    City
                  </span>
                </div>
                <p style={{ fontSize: '0.925rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {student.city || 'Bengaluru'}
                </p>
              </div>

              {/* State */}
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <Compass size={15} color="var(--color-warning)" />
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    State / Region
                  </span>
                </div>
                <p style={{ fontSize: '0.925rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {student.state || 'Karnataka'}
                </p>
              </div>

              {/* Postal Code */}
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <Hash size={15} color="var(--color-info)" />
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Postal Code
                  </span>
                </div>
                <p style={{ fontSize: '0.925rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {student.postalCode || '560038'}
                </p>
              </div>

              {/* Country */}
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <Globe size={15} color="var(--color-success)" />
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Country
                  </span>
                </div>
                <p style={{ fontSize: '0.925rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {student.country || 'India'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <StudentModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleUpdate}
        studentToEdit={student}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        student={student}
      />
    </div>
  );
};
export default StudentDetails;
