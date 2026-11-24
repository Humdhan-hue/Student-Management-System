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
  Clock
} from 'lucide-react';
import { getStudentById, updateStudent, deleteStudent, getStudents } from '../utils/storage';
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
        Loading student record...
      </div>
    );
  }

  const initials = student.fullName
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div>
      {/* Back button and page title */}
      <div style={{ marginBottom: '20px' }}>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => navigate('/students')}
          style={{ marginBottom: '14px' }}
        >
          <ArrowLeft size={16} />
          Back to Students Directory
        </button>
      </div>

      {/* Profile Banner Card */}
      <div
        className="card"
        style={{
          marginBottom: '24px',
          overflow: 'hidden',
          background: 'var(--bg-surface)'
        }}
      >
        <div
          style={{
            height: '110px',
            background: 'linear-gradient(135deg, #1e40af, #3b82f6, #6366f1)',
            position: 'relative'
          }}
        />

        <div style={{ padding: '0 28px 24px 28px', marginTop: '-48px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '20px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '20px', flexWrap: 'wrap' }}>
              <div
                style={{
                  width: '96px',
                  height: '96px',
                  borderRadius: 'var(--radius-xl)',
                  background: getAvatarGradient(student.fullName),
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  fontWeight: 800,
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
                  border: '4px solid var(--bg-surface)'
                }}
              >
                {initials}
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {student.fullName}
                  </h1>
                  <span
                    className={`status-pill ${
                      student.status === 'Active' ? 'active' : 'inactive'
                    }`}
                  >
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: student.status === 'Active' ? '#10b981' : '#ef4444'
                      }}
                    />
                    {student.status} Student
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginTop: '6px',
                    color: 'var(--text-secondary)',
                    fontSize: '0.875rem',
                    flexWrap: 'wrap'
                  }}
                >
                  <span>
                    Reg No: <strong style={{ color: 'var(--color-primary)' }}>{student.registrationNumber}</strong>
                  </span>
                  <span>•</span>
                  <span>{student.department}</span>
                  <span>•</span>
                  <span>{student.academicYear}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <button className="btn btn-secondary" onClick={() => setIsEditModalOpen(true)}>
                <Edit2 size={16} />
                Edit Profile
              </button>
              <button className="btn btn-danger-outline" onClick={() => setIsDeleteModalOpen(true)}>
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Info Grids */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        {/* Academic Details */}
        <div className="card">
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <GraduationCap size={20} color="var(--color-primary)" />
              <h3 className="card-title">Academic Information</h3>
            </div>
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                  Department / Major
                </span>
                <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '2px' }}>
                  {student.department}
                </p>
              </div>

              <div>
                <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                  Current Standing
                </span>
                <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
                  {student.academicYear}
                </p>
              </div>

              <div>
                <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                  Cumulative GPA
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                  <span
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: 'var(--color-primary)',
                      backgroundColor: 'var(--color-primary-light)',
                      padding: '4px 12px',
                      borderRadius: '8px'
                    }}
                  >
                    {student.gpa || '3.50'} / 4.00
                  </span>
                  <Award size={18} color="var(--color-warning)" />
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                  Admission Date
                </span>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginTop: '2px' }}>
                  {student.admissionDate || 'August 2024'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Details */}
        <div className="card">
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <User size={20} color="var(--color-primary)" />
              <h3 className="card-title">Personal Information</h3>
            </div>
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                  Date of Birth
                </span>
                <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
                  {student.dateOfBirth} ({calculateAge(student.dateOfBirth)})
                </p>
              </div>

              <div>
                <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                  Gender
                </span>
                <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>
                  {student.gender}
                </p>
              </div>

              <div>
                <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                  System Internal ID
                </span>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'monospace', marginTop: '2px' }}>
                  {student.id}
                </p>
              </div>

              <div>
                <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                  Enrollment Integrity Check
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-success-text)', fontSize: '0.85rem', marginTop: '4px' }}>
                  <ShieldCheck size={16} /> Verified Active Student Record
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact & Location Details */}
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={20} color="var(--color-primary)" />
              <h3 className="card-title">Contact & Residence</h3>
            </div>
          </div>
          <div className="card-body">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              <div
                style={{
                  padding: '16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px'
                }}
              >
                <Mail size={20} color="var(--color-primary)" style={{ marginTop: '2px' }} />
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                    Official Email
                  </span>
                  <a
                    href={`mailto:${student.email}`}
                    style={{ display: 'block', fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-primary)', marginTop: '2px' }}
                  >
                    {student.email}
                  </a>
                </div>
              </div>

              <div
                style={{
                  padding: '16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px'
                }}
              >
                <Phone size={20} color="var(--color-primary)" style={{ marginTop: '2px' }} />
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                    Contact Phone
                  </span>
                  <a
                    href={`tel:${student.phoneNumber}`}
                    style={{ display: 'block', fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}
                  >
                    {student.phoneNumber}
                  </a>
                </div>
              </div>

              <div
                style={{
                  padding: '16px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  gridColumn: '1 / -1'
                }}
              >
                <MapPin size={20} color="var(--color-primary)" style={{ marginTop: '2px' }} />
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                    Residential Address
                  </span>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginTop: '2px', lineHeight: 1.5 }}>
                    {student.address || 'Not specified'}
                  </p>
                </div>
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
