import React, { useState, useEffect } from 'react';
import { X, UserPlus, CheckCircle, AlertCircle, Award, MapPin } from 'lucide-react';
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
    city: 'Bengaluru',
    state: 'Karnataka',
    postalCode: '560038',
    country: 'India',
    status: 'Active',
    gpa: '8.75'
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
        city: studentToEdit.city || 'Bengaluru',
        state: studentToEdit.state || 'Karnataka',
        postalCode: studentToEdit.postalCode || '560038',
        country: studentToEdit.country || 'India',
        status: studentToEdit.status || 'Active',
        gpa: studentToEdit.gpa || '8.75'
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
      errs.address = 'Street address is required.';
    }

    if (!formData.city.trim()) {
      errs.city = 'City is required.';
    }

    // CGPA Validation (0.00 to 10.00 scale)
    if (formData.gpa !== undefined && formData.gpa !== '') {
      const gpaNum = parseFloat(formData.gpa);
      if (isNaN(gpaNum) || gpaNum < 0 || gpaNum > 10) {
        errs.gpa = 'CGPA must be a valid number between 0.00 and 10.00.';
      }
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
      let formattedGpa = '8.75';
      if (formData.gpa !== '') {
        const parsed = parseFloat(formData.gpa);
        formattedGpa = !isNaN(parsed) ? Math.min(10, Math.max(0, parsed)).toFixed(2) : '8.75';
      }

      onSave({
        ...formData,
        fullName: formData.fullName.trim(),
        registrationNumber: formData.registrationNumber.trim().toUpperCase(),
        email: formData.email.trim().toLowerCase(),
        phoneNumber: formData.phoneNumber.trim(),
        address: formData.address.trim(),
        city: formData.city.trim(),
        state: formData.state.trim() || 'Karnataka',
        postalCode: formData.postalCode.trim() || '560038',
        country: formData.country.trim() || 'India',
        gpa: formattedGpa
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
      <div className="modal-content" style={{ maxWidth: '680px' }} onClick={(e) => e.stopPropagation()}>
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
                  : 'Enter student information to enroll them in the directory'}
              </p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close dialog">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
          <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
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
                  placeholder="e.g. Aarav Sharma"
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
                  placeholder="e.g. REG2024001"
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

              {/* CGPA (0.00 – 10.00 Scale) */}
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>Cumulative CGPA (0.00 – 10.00)</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: 600 }}>10-Point Scale</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0.00"
                  max="10.00"
                  name="gpa"
                  className={`form-control ${errors.gpa ? 'has-error' : ''}`}
                  placeholder="e.g. 8.75"
                  value={formData.gpa}
                  onChange={handleChange}
                />
                {errors.gpa && <span className="form-error">{errors.gpa}</span>}
              </div>

              {/* Address Header Divider */}
              <div className="form-group col-span-2" style={{ marginTop: '8px', borderTop: '1px solid var(--border-color)', paddingTop: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  <MapPin size={16} color="var(--color-primary)" />
                  <span>Contact & Residence Details</span>
                </div>
              </div>

              {/* Street Address */}
              <div className="form-group col-span-2">
                <label className="form-label">
                  Street Address <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="address"
                  className={`form-control ${errors.address ? 'has-error' : ''}`}
                  placeholder="e.g. Flat 402, Green Valley Apartments"
                  value={formData.address}
                  onChange={handleChange}
                />
                {errors.address && <span className="form-error">{errors.address}</span>}
              </div>

              {/* City */}
              <div className="form-group">
                <label className="form-label">
                  City <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  className={`form-control ${errors.city ? 'has-error' : ''}`}
                  placeholder="e.g. Bengaluru"
                  value={formData.city}
                  onChange={handleChange}
                />
                {errors.city && <span className="form-error">{errors.city}</span>}
              </div>

              {/* State */}
              <div className="form-group">
                <label className="form-label">State / Region</label>
                <input
                  type="text"
                  name="state"
                  className="form-control"
                  placeholder="e.g. Karnataka"
                  value={formData.state}
                  onChange={handleChange}
                />
              </div>

              {/* Postal Code */}
              <div className="form-group">
                <label className="form-label">Postal / ZIP Code</label>
                <input
                  type="text"
                  name="postalCode"
                  className="form-control"
                  placeholder="e.g. 560038"
                  value={formData.postalCode}
                  onChange={handleChange}
                />
              </div>

              {/* Country */}
              <div className="form-group">
                <label className="form-label">Country</label>
                <input
                  type="text"
                  name="country"
                  className="form-control"
                  placeholder="e.g. India"
                  value={formData.country}
                  onChange={handleChange}
                />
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
