import React from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';

export const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, student }) => {
  if (!isOpen || !student) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header" style={{ borderBottomColor: 'var(--color-danger-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                backgroundColor: 'var(--color-danger-light)',
                color: 'var(--color-danger)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <AlertTriangle size={20} />
            </div>
            <h3 className="modal-title" style={{ color: 'var(--color-danger)' }}>
              Confirm Deletion
            </h3>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close dialog">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ textAlign: 'center', padding: '24px 20px' }}>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
            Are you sure you want to permanently delete this student record?
          </p>

          <div
            style={{
              backgroundColor: 'var(--bg-surface-hover)',
              padding: '12px 16px',
              borderRadius: '8px',
              margin: '14px 0',
              border: '1px solid var(--border-color)',
              textAlign: 'left'
            }}
          >
            <div style={{ fontWeight: 700, fontSize: '0.925rem', color: 'var(--text-primary)' }}>
              {student.fullName}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Reg No: <strong>{student.registrationNumber}</strong> • {student.department}
            </div>
          </div>

          <p style={{ fontSize: '0.8rem', color: 'var(--color-danger)', fontWeight: 500 }}>
            This action cannot be undone and will immediately remove the student from LocalStorage.
          </p>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => {
              onConfirm(student.id);
              onClose();
            }}
          >
            <Trash2 size={16} />
            Delete Student
          </button>
        </div>
      </div>
    </div>
  );
};
export default DeleteConfirmModal;
