import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate, useOutletContext } from 'react-router-dom';
import {
  Search,
  Plus,
  Filter,
  Download,
  Trash2,
  Edit2,
  Eye,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  GraduationCap,
  Users,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { getStudents, addStudent, updateStudent, deleteStudent } from '../utils/storage';
import { DEPARTMENTS, ACADEMIC_YEARS } from '../data/students';
import StudentModal from '../components/StudentModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';

export const Student = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const outletCtx = useOutletContext() || {};

  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedDept, setSelectedDept] = useState(searchParams.get('department') || 'All');
  const [selectedYear, setSelectedYear] = useState(searchParams.get('year') || 'All');
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') || 'All');
  const [sortBy, setSortBy] = useState('name-asc');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [deletingStudent, setDeletingStudent] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState(null);

  // Sync with search params if changed from Navbar
  useEffect(() => {
    const query = searchParams.get('search');
    if (query !== null) {
      setSearchQuery(query);
    }
  }, [searchParams]);

  const loadStudents = () => {
    const list = getStudents();
    setStudents(list);
    if (outletCtx.onDataChanged) outletCtx.onDataChanged();
  };

  useEffect(() => {
    loadStudents();
  }, [outletCtx.studentCount]);

  const showNotification = (text, type = 'success') => {
    setFeedbackMessage({ text, type });
    setTimeout(() => setFeedbackMessage(null), 3500);
  };

  // Add / Edit Handlers
  const handleOpenAddModal = () => {
    setEditingStudent(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (student) => {
    setEditingStudent(student);
    setIsModalOpen(true);
  };

  const handleSaveStudent = (formData) => {
    try {
      if (editingStudent) {
        updateStudent(editingStudent.id, formData);
        showNotification(`Student "${formData.fullName}" updated successfully.`);
      } else {
        addStudent(formData);
        showNotification(`Student "${formData.fullName}" added to the directory.`);
      }
      loadStudents();
    } catch (err) {
      alert(err.message);
    }
  };

  // Delete Handler
  const handleDeleteConfirm = (id) => {
    try {
      deleteStudent(id);
      showNotification('Student record deleted successfully.', 'info');
      loadStudents();
    } catch (err) {
      alert(err.message);
    }
  };

  // Filter & Search Logic
  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      // Search
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        s.fullName.toLowerCase().includes(query) ||
        s.registrationNumber.toLowerCase().includes(query) ||
        s.email.toLowerCase().includes(query) ||
        s.department.toLowerCase().includes(query);

      // Dept filter
      const matchesDept = selectedDept === 'All' || s.department === selectedDept;

      // Year filter
      const matchesYear = selectedYear === 'All' || s.academicYear === selectedYear;

      // Status filter
      const matchesStatus = selectedStatus === 'All' || s.status === selectedStatus;

      return matchesSearch && matchesDept && matchesYear && matchesStatus;
    });
  }, [students, searchQuery, selectedDept, selectedYear, selectedStatus]);

  // Sorting Logic
  const sortedStudents = useMemo(() => {
    const list = [...filteredStudents];
    if (sortBy === 'name-asc') {
      list.sort((a, b) => a.fullName.localeCompare(b.fullName));
    } else if (sortBy === 'name-desc') {
      list.sort((a, b) => b.fullName.localeCompare(a.fullName));
    } else if (sortBy === 'reg-asc') {
      list.sort((a, b) => a.registrationNumber.localeCompare(b.registrationNumber));
    } else if (sortBy === 'date-newest') {
      list.sort((a, b) => new Date(b.admissionDate || 0) - new Date(a.admissionDate || 0));
    }
    return list;
  }, [filteredStudents, sortBy]);

  // Pagination Slice
  const totalPages = Math.ceil(sortedStudents.length / itemsPerPage) || 1;
  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedStudents.slice(start, start + itemsPerPage);
  }, [sortedStudents, currentPage, itemsPerPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Export to CSV
  const handleExportCSV = () => {
    if (sortedStudents.length === 0) {
      alert('No students to export under current filters.');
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
    const rows = sortedStudents.map((s) => [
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
    link.setAttribute('download', `edupulse_students_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedDept('All');
    setSelectedYear('All');
    setSelectedStatus('All');
    setSearchParams({});
    setCurrentPage(1);
  };

  return (
    <div>
      {/* Toast Alert */}
      {feedbackMessage && (
        <div
          style={{
            position: 'fixed',
            top: '20px',
            right: '24px',
            zIndex: 150,
            backgroundColor: feedbackMessage.type === 'info' ? '#2563eb' : '#10b981',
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
          <CheckCircle size={18} />
          {feedbackMessage.text}
        </div>
      )}

      {/* Header */}
      <div className="page-header">
        <div className="page-title-group">
          <h1>Student Directory</h1>
          <p>
            Browse, manage, search, and update all enrolled students across all departments.
          </p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary" onClick={handleExportCSV}>
            <Download size={16} />
            Export Filtered CSV
          </button>
          <button className="btn btn-primary" onClick={handleOpenAddModal}>
            <Plus size={18} />
            Add New Student
          </button>
        </div>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="filter-toolbar">
        {/* Search */}
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            className="search-input"
            placeholder="Search by student name, registration #, or email..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        {/* Filter Controls */}
        <div className="filter-group">
          {/* Department Filter */}
          <select
            className="filter-select"
            value={selectedDept}
            onChange={(e) => {
              setSelectedDept(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          {/* Academic Year Filter */}
          <select
            className="filter-select"
            value={selectedYear}
            onChange={(e) => {
              setSelectedYear(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Years</option>
            {ACADEMIC_YEARS.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            className="filter-select"
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          {/* Sort By */}
          <select
            className="filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name-asc">Sort: Name (A-Z)</option>
            <option value="name-desc">Sort: Name (Z-A)</option>
            <option value="reg-asc">Sort: Reg #</option>
            <option value="date-newest">Sort: Newest Added</option>
          </select>

          {(searchQuery || selectedDept !== 'All' || selectedYear !== 'All' || selectedStatus !== 'All') && (
            <button
              className="btn btn-secondary btn-sm"
              onClick={clearAllFilters}
              style={{ color: 'var(--color-danger)' }}
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Main Table Card */}
      <div className="card">
        <div className="card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h3 className="card-title">Enrolled Students</h3>
            <p className="card-subtitle">
              Showing <strong>{paginatedStudents.length}</strong> of{' '}
              <strong>{sortedStudents.length}</strong> matching records (Total: {students.length})
            </p>
          </div>
        </div>

        <div className="card-body" style={{ padding: 0 }}>
          <div className="table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student Info</th>
                  <th>Reg Number</th>
                  <th>Department</th>
                  <th>Academic Year</th>
                  <th>Gender</th>
                  <th>Status</th>
                  <th>CGPA (10.0)</th>
                  <th style={{ textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedStudents.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{ textAlign: 'center', padding: '48px 20px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                        <div
                          style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--bg-surface-hover)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--text-muted)'
                          }}
                        >
                          <Search size={24} />
                        </div>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>No students found</h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', maxWidth: '400px' }}>
                          No students matched your search query or filter criteria. Try adjusting your search or clear all filters.
                        </p>
                        <button className="btn btn-secondary btn-sm" onClick={clearAllFilters}>
                          Clear All Filters
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedStudents.map((student) => {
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
                          <code style={{ fontWeight: 700, color: 'var(--color-primary)' }}>
                            {student.registrationNumber}
                          </code>
                        </td>

                        <td>
                          <span className="badge-dept">{student.department}</span>
                        </td>

                        <td>
                          <span style={{ fontWeight: 500, fontSize: '0.85rem' }}>
                            {student.academicYear}
                          </span>
                        </td>

                        <td>
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            {student.gender}
                          </span>
                        </td>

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

                        <td>
                          <span
                            style={{
                              fontWeight: 700,
                              fontSize: '0.85rem',
                              color: (parseFloat(student.gpa) || 0) >= 8.5 ? 'var(--color-success-text)' : 'var(--text-primary)'
                            }}
                          >
                            {student.gpa || '—'}
                          </span>
                        </td>

                        <td>
                          <div className="table-actions" style={{ justifyContent: 'center' }}>
                            <button
                              className="action-btn view"
                              title="View Full Profile"
                              onClick={() => navigate(`/students/${student.id}`)}
                            >
                              <Eye size={16} />
                            </button>
                            <button
                              className="action-btn edit"
                              title="Edit Student"
                              onClick={() => handleOpenEditModal(student)}
                            >
                              <Edit2 size={16} />
                            </button>
                            <button
                              className="action-btn delete"
                              title="Delete Student"
                              onClick={() => setDeletingStudent(student)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div
              style={{
                padding: '16px 24px',
                borderTop: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px'
              }}
            >
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
              </span>

              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  style={{ opacity: currentPage === 1 ? 0.5 : 1 }}
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                  <button
                    key={pg}
                    className={`btn btn-sm ${
                      currentPage === pg ? 'btn-primary' : 'btn-secondary'
                    }`}
                    onClick={() => handlePageChange(pg)}
                    style={{ minWidth: '34px' }}
                  >
                    {pg}
                  </button>
                ))}

                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  style={{ opacity: currentPage === totalPages ? 0.5 : 1 }}
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Student Modal */}
      <StudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveStudent}
        studentToEdit={editingStudent}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={Boolean(deletingStudent)}
        onClose={() => setDeletingStudent(null)}
        onConfirm={handleDeleteConfirm}
        student={deletingStudent}
      />
    </div>
  );
};
export default Student;
