import React, { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import {
  Users,
  UserCheck,
  UserX,
  Building2,
  PlusCircle,
  ArrowRight,
  TrendingUp,
  Download,
  Calendar,
  Eye,
  GraduationCap,
  Sparkles
} from 'lucide-react';
import { getStudents, addStudent } from '../utils/storage';
import { DEPARTMENTS } from '../data/students';
import StudentModal from '../components/StudentModal';

export const Home = () => {
  const navigate = useNavigate();
  const outletCtx = useOutletContext() || {};
  const [students, setStudents] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    setStudents(getStudents());
  }, [outletCtx.studentCount]);

  const refreshData = () => {
    const list = getStudents();
    setStudents(list);
    if (outletCtx.onDataChanged) outletCtx.onDataChanged();
  };

  const handleAddStudent = (newStudentData) => {
    addStudent(newStudentData);
    refreshData();
  };

  // Calculations & Statistics
  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.status === 'Active').length;
  const inactiveStudents = totalStudents - activeStudents;
  const maleCount = students.filter((s) => s.gender === 'Male').length;
  const femaleCount = students.filter((s) => s.gender === 'Female').length;
  const otherGenderCount = totalStudents - (maleCount + femaleCount);
  const avgCgpa = totalStudents > 0
    ? (students.reduce((acc, s) => acc + (parseFloat(s.gpa) || 0), 0) / totalStudents).toFixed(2)
    : '0.00';

  // Department counts
  const deptStats = DEPARTMENTS.map((dept) => {
    const count = students.filter((s) => s.department === dept).length;
    const percentage = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
    return { name: dept, count, percentage };
  });

  // Academic year counts
  const yearCounts = {
    '1st Year': students.filter((s) => s.academicYear === '1st Year').length,
    '2nd Year': students.filter((s) => s.academicYear === '2nd Year').length,
    '3rd Year': students.filter((s) => s.academicYear === '3rd Year').length,
    '4th Year': students.filter((s) => s.academicYear === '4th Year').length
  };

  // Recent 5 registrations
  const recentStudents = [...students].slice(0, 5);

  // Export to CSV
  const handleExportCSV = () => {
    if (students.length === 0) {
      alert('No students to export.');
      return;
    }
    const headers = [
      'Registration Number',
      'Full Name',
      'Email',
      'Phone Number',
      'Gender',
      'Department',
      'Academic Year',
      'Status',
      'CGPA (0-10 Scale)',
      'Date of Birth',
      'Address',
      'City',
      'State',
      'Postal Code',
      'Country'
    ];
    const rows = students.map((s) => [
      `"${s.registrationNumber}"`,
      `"${s.fullName}"`,
      `"${s.email}"`,
      `"${s.phoneNumber}"`,
      `"${s.gender}"`,
      `"${s.department}"`,
      `"${s.academicYear}"`,
      `"${s.status}"`,
      `"${s.gpa || 'N/A'}"`,
      `"${s.dateOfBirth}"`,
      `"${(s.address || '').replace(/"/g, '""')}"`,
      `"${s.city || 'Bengaluru'}"`,
      `"${s.state || 'Karnataka'}"`,
      `"${s.postalCode || '560038'}"`,
      `"${s.country || 'India'}"`
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `edupulse_students_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Avatar background helper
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

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div className="page-title-group">
          <h1>Academic Dashboard</h1>
          <p>
            Welcome back, Admin. Real-time overview of student enrollment and department metrics.
          </p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary" onClick={handleExportCSV}>
            <Download size={16} />
            Export CSV
          </button>
          <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)}>
            <PlusCircle size={16} />
            Add New Student
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {/* Total Students */}
        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">Total Enrollment</span>
            <span className="stat-value">{totalStudents}</span>
            <div className="stat-badge">
              <TrendingUp size={12} /> Live LocalStorage Sync
            </div>
          </div>
          <div
            className="stat-icon"
            style={{
              backgroundColor: 'var(--color-primary-light)',
              color: 'var(--color-primary)'
            }}
          >
            <Users size={24} />
          </div>
        </div>

        {/* Active Students */}
        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">Active Students</span>
            <span className="stat-value">{activeStudents}</span>
            <div className="stat-badge" style={{ backgroundColor: 'var(--color-success-light)', color: 'var(--color-success-text)' }}>
              {totalStudents > 0 ? `${Math.round((activeStudents / totalStudents) * 100)}% active rate` : '0%'}
            </div>
          </div>
          <div
            className="stat-icon"
            style={{
              backgroundColor: 'var(--color-success-light)',
              color: 'var(--color-success-text)'
            }}
          >
            <UserCheck size={24} />
          </div>
        </div>

        {/* Gender Breakdown */}
        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">Gender Diversity</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginTop: '8px' }}>
              <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>{maleCount} <small style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>M</small></span>
              <span style={{ color: 'var(--border-strong)' }}>/</span>
              <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>{femaleCount} <small style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>F</small></span>
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              {totalStudents > 0 ? `${Math.round((femaleCount / totalStudents) * 100)}% Female representation` : ''}
            </span>
          </div>
          <div
            className="stat-icon"
            style={{
              backgroundColor: 'var(--color-indigo-light)',
              color: 'var(--color-indigo)'
            }}
          >
            <GraduationCap size={24} />
          </div>
        </div>

        {/* Departments */}
        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">Departments</span>
            <span className="stat-value">{DEPARTMENTS.length}</span>
            <div className="stat-badge" style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', marginTop: '2px' }}>
              Avg CGPA: {avgCgpa} / 10.0
            </div>
          </div>
          <div
            className="stat-icon"
            style={{
              backgroundColor: 'var(--color-warning-light)',
              color: 'var(--color-warning-text)'
            }}
          >
            <Building2 size={24} />
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px', marginBottom: '28px' }}>
        {/* Department Distribution (Horizontal Bar Chart) */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Department Distribution</h3>
              <p className="card-subtitle">Student enrollment count per faculty</p>
            </div>
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {deptStats.map((item, index) => {
                const colors = ['#2563eb', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
                const barColor = colors[index % colors.length];

                return (
                  <div key={item.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.name}</span>
                      <span style={{ color: 'var(--text-secondary)', fontWeight: 700 }}>
                        {item.count} ({item.percentage}%)
                      </span>
                    </div>
                    <div
                      style={{
                        width: '100%',
                        height: '10px',
                        backgroundColor: 'var(--border-light)',
                        borderRadius: '999px',
                        overflow: 'hidden'
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${item.percentage}%`,
                          backgroundColor: barColor,
                          borderRadius: '999px',
                          transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Academic Year & Gender Distribution */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Batch & Cohort Analysis</h3>
              <p className="card-subtitle">Distribution across years and demographics</p>
            </div>
          </div>
          <div className="card-body">
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Students by Academic Year
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '24px' }}>
              {Object.entries(yearCounts).map(([year, count]) => (
                <div
                  key={year}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{year}</span>
                  <span
                    style={{
                      fontSize: '0.9rem',
                      fontWeight: 800,
                      color: 'var(--color-primary)',
                      backgroundColor: 'var(--color-primary-light)',
                      padding: '2px 8px',
                      borderRadius: '12px'
                    }}
                  >
                    {count}
                  </span>
                </div>
              ))}
            </div>

            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '12px' }}>
              Gender Ratio
            </h4>
            {totalStudents > 0 ? (
              <div>
                <div
                  style={{
                    display: 'flex',
                    height: '24px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    marginBottom: '8px'
                  }}
                >
                  <div
                    style={{
                      width: `${(maleCount / totalStudents) * 100}%`,
                      backgroundColor: '#2563eb',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      fontSize: '0.75rem',
                      fontWeight: 700
                    }}
                    title={`Male: ${maleCount}`}
                  >
                    {maleCount > 0 && `${Math.round((maleCount / totalStudents) * 100)}%`}
                  </div>
                  <div
                    style={{
                      width: `${(femaleCount / totalStudents) * 100}%`,
                      backgroundColor: '#ec4899',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      fontSize: '0.75rem',
                      fontWeight: 700
                    }}
                    title={`Female: ${femaleCount}`}
                  >
                    {femaleCount > 0 && `${Math.round((femaleCount / totalStudents) * 100)}%`}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#2563eb' }} />
                    Male: <strong>{maleCount}</strong>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ec4899' }} />
                    Female: <strong>{femaleCount}</strong>
                  </div>
                </div>
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No student records recorded.</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Registrations Table */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Recent Registrations</h3>
            <p className="card-subtitle">Latest enrolled students in the directory</p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/students')}>
            View All ({totalStudents})
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="card-body" style={{ padding: 0 }}>
          <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Reg Number</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentStudents.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                      No student records available.
                    </td>
                  </tr>
                ) : (
                  recentStudents.map((student) => {
                    const initials = student.fullName
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase();

                    return (
                      <tr key={student.id}>
                        <td>
                          <div className="student-cell">
                            <div
                              className="student-avatar"
                              style={{ background: getAvatarGradient(student.fullName) }}
                            >
                              {initials}
                            </div>
                            <div>
                              <span className="student-name">{student.fullName}</span>
                              <span className="student-email">{student.email}</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <code style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                            {student.registrationNumber}
                          </code>
                        </td>
                        <td>
                          <span className="badge-dept">{student.department}</span>
                        </td>
                        <td>{student.academicYear}</td>
                        <td>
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
                            {student.status}
                          </span>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <button
                            className="action-btn view"
                            title="View Profile"
                            onClick={() => navigate(`/students/${student.id}`)}
                          >
                            <Eye size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Student Modal */}
      <StudentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleAddStudent}
      />
    </div>
  );
};
export default Home;
