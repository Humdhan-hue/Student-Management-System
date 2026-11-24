import React, { useState, useEffect } from 'react';
import { X, UserPlus, CheckCircle, AlertCircle } from 'lucide-react';
import { DEPARTMENTS, ACADEMIC_YEARS } from '../data/students';
import { isRegNumberTaken } from '../utils/storage';

export const StudentModal = ({ isOpen, onClose, onSave, studentToEdit = null }) => {
  const isEditing = Boolean(studentToEdit);

  const initialFormState = {
    fullName: '',
    registrationNumber: '',
    email: '',
    phoneNumber: '',
    gender: 'Male',
    department: DEPARTMENTS[0],
    academicYear: ACADEMIC_YEARS[0],
    dateOfBirth: '',
    address: '',
    status: 'Active',
    gpa: '3.50'
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (studentToEdit) {
      setFormData({
        fullName: studentToEdit.fullName || '',
        registrationNumber: studentToEdit.registrationNumber || '',
        email: studentToEdit.email || '',
        phoneNumber: studentToEdit.phoneNumber || '',
        gender: studentToEdit.gender || 'Male',
        department: studentToEdit.department || DEPARTMENTS[0],
        academicYear: studentToEdit.academicYear || ACADEMIC_YEARS[0],
        dateOfBirth: studentToEdit.dateOfBirth || '',
        address: studentToEdit.address || '',
        status: studentToEdit.status || 'Active',
        gpa: studentToEdit.gpa || '3.50'
      });
    } else {
      setFormData(initialFormState);
    }
    setErrors({});
  }, [studentToEdit, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};

    if (!formData.fullName.trim()) {
      errs.fullName = 'Full name is required.';
    } else if (formData.fullName.trim().length < 3) {
      errs.fullName = 'Name must be at least 3 characters.';
    }

    if (!formData.registrationNumber.trim()) {
      errs.registrationNumber = 'Registration number is required.';
    } else if (!/^[A-Za-z0-9_-]{4,15}$/.test(formData.registrationNumber.trim())) {
      errs.registrationNumber = 'Reg number must be 4-15 alphanumeric characters.';
    } else if (isRegNumberTaken(formData.registrationNumber.trim(), studentToEdit?.id)) {
      errs.registrationNumber = `Registration number "${formData.registrationNumber.toUpperCase()}" is already registered.`;
    }

    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!formData.phoneNumber.trim()) {
      errs.phoneNumber = 'Phone number is required.';
    } else if (formData.phoneNumber.trim().length < 7) {
      errs.phoneNumber = 'Please enter a valid phone number.';
    }

    if (!formData.dateOfBirth) {
      errs.dateOfBirth = 'Date of birth is required.';
    }

    if (!formData.address.trim()) {
      errs.address = 'Residential address is required.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      onSave({
        ...formData,
        fullName: formData.fullName.trim(),
        registrationNumber: formData.registrationNumber.trim().toUpperCase(),
        email: formData.email.trim().toLowerCase(),
        phoneNumber: formData.phoneNumber.trim(),
        address: formData.address.trim()
      });
      onClose();
    } catch (err) {
      setErrors((prev) => ({ ...prev, general: err.message }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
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
              <UserPlus size={20} />
            </div>
            <div>
              <h3 className="modal-title">
                {isEditing ? 'Edit Student Details' : 'Register New Student'}
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {isEditing
                  ? `Updating record for ${studentToEdit.fullName}`
                  : 'Enter student information to enroll them in the system'}
              </p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close dialog">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
          <div className="modal-body">
            {errors.general && (
              <div
                style={{
                  padding: '12px',
                  backgroundColor: 'var(--color-danger-light)',
                  color: 'var(--color-danger-text)',
                  border: '1px solid var(--color-danger-border)',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <AlertCircle size={16} />
                {errors.general}
              </div>
            )}

            <div className="form-grid">
              {/* Full Name */}
              <div className="form-group">
                <label className="form-label">
                  Full Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  className={`form-control ${errors.fullName ? 'has-error' : ''}`}
                  placeholder="e.g. John Doe"
                  value={formData.fullName}
                  onChange={handleChange}
                />
                {errors.fullName && <span className="form-error">{errors.fullName}</span>}
              </div>

              {/* Registration Number */}
              <div className="form-group">
                <label className="form-label">
                  Registration Number <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="registrationNumber"
                  className={`form-control ${errors.registrationNumber ? 'has-error' : ''}`}
                  placeholder="e.g. REG2024101"
                  value={formData.registrationNumber}
                  onChange={handleChange}
                  style={{ textTransform: 'uppercase' }}
                />
                {errors.registrationNumber && (
                  <span className="form-error">{errors.registrationNumber}</span>
                )}
              </div>

              {/* Email */}
              <div className="form-group">
                <label className="form-label">
                  Email Address <span className="required">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  className={`form-control ${errors.email ? 'has-error' : ''}`}
                  placeholder="e.g. student@edupulse.edu"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              {/* Phone */}
              <div className="form-group">
                <label className="form-label">
                  Phone Number <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  className={`form-control ${errors.phoneNumber ? 'has-error' : ''}`}
                  placeholder="e.g. +91 98765 43210"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                />
                {errors.phoneNumber && <span className="form-error">{errors.phoneNumber}</span>}
              </div>

              {/* Gender */}
              <div className="form-group">
                <label className="form-label">
                  Gender <span className="required">*</span>
                </label>
                <select
                  name="gender"
                  className="form-control"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Department */}
              <div className="form-group">
                <label className="form-label">
                  Department <span className="required">*</span>
                </label>
                <select
                  name="department"
                  className="form-control"
                  value={formData.department}
                  onChange={handleChange}
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              {/* Academic Year */}
              <div className="form-group">
                <label className="form-label">
                  Academic Year <span className="required">*</span>
                </label>
                <select
                  name="academicYear"
                  className="form-control"
                  value={formData.academicYear}
                  onChange={handleChange}
                >
                  {ACADEMIC_YEARS.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date of Birth */}
              <div className="form-group">
                <label className="form-label">
                  Date of Birth <span className="required">*</span>
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  className={`form-control ${errors.dateOfBirth ? 'has-error' : ''}`}
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                />
                {errors.dateOfBirth && <span className="form-error">{errors.dateOfBirth}</span>}
              </div>

              {/* Status */}
              <div className="form-group">
                <label className="form-label">Enrollment Status</label>
                <select
                  name="status"
                  className="form-control"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              {/* GPA */}
              <div className="form-group">
                <label className="form-label">Current GPA (0.00 - 4.00)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.00"
                  max="4.00"
                  name="gpa"
                  className="form-control"
                  placeholder="3.50"
                  value={formData.gpa}
                  onChange={handleChange}
                />
              </div>

              {/* Address */}
              <div className="form-group col-span-2">
                <label className="form-label">
                  Address <span className="required">*</span>
                </label>
                <textarea
                  name="address"
                  rows="3"
                  className={`form-control ${errors.address ? 'has-error' : ''}`}
                  placeholder="Enter full residential address..."
                  value={formData.address}
                  onChange={handleChange}
                />
                {errors.address && <span className="form-error">{errors.address}</span>}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              <CheckCircle size={16} />
              {isEditing ? 'Save Changes' : 'Register Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default StudentModal;
