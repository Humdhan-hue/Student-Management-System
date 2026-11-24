import { INITIAL_STUDENTS } from '../data/students';

const STORAGE_KEY = 'edupulse_students_data_v1';
const MIGRATION_KEY = 'edupulse_cgpa_scale_v2';

/**
 * Migrates existing student records from the old 0-4 CGPA scale to the new 0-10 CGPA scale.
 * Formula: New CGPA = (Old CGPA / 4) * 10
 * This migration runs safely exactly once.
 */
export const runCgpaScaleMigration = (students) => {
  if (!Array.isArray(students)) return students;

  const alreadyMigrated = localStorage.getItem(MIGRATION_KEY);
  if (alreadyMigrated === 'true') {
    return students;
  }

  let modified = false;
  const migrated = students.map((s) => {
    let updated = { ...s };

    // Migrate CGPA if in 0-4 range
    if (s.gpa !== undefined && s.gpa !== null) {
      const num = parseFloat(s.gpa);
      // If student has an old CGPA (<= 4.00) and > 0, scale proportionally to 10
      if (!isNaN(num) && num > 0 && num <= 4.0) {
        const scaled = (num / 4) * 10;
        updated.gpa = scaled.toFixed(2);
        modified = true;
      }
    } else {
      updated.gpa = "8.75";
      modified = true;
    }

    // Backfill address breakdown if missing
    if (!updated.city || !updated.country) {
      const rawAddr = s.address || '';
      const parts = rawAddr.split(',').map((p) => p.trim());
      if (parts.length >= 2) {
        updated.city = updated.city || parts[parts.length - 2] || 'Metropolis';
        updated.state = updated.state || parts[parts.length - 1] || 'State';
      } else {
        updated.city = updated.city || 'Bengaluru';
        updated.state = updated.state || 'Karnataka';
      }
      updated.postalCode = updated.postalCode || '560001';
      updated.country = updated.country || 'India';
      modified = true;
    }

    return updated;
  });

  localStorage.setItem(MIGRATION_KEY, 'true');
  if (modified) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
  }
  return migrated;
};

/**
 * Initializes LocalStorage with seed data if not already present.
 */
export const initializeStorage = () => {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STUDENTS));
      localStorage.setItem(MIGRATION_KEY, 'true');
      return INITIAL_STUDENTS;
    }
    const parsed = JSON.parse(existing);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STUDENTS));
      localStorage.setItem(MIGRATION_KEY, 'true');
      return INITIAL_STUDENTS;
    }

    // Run safe migration for existing records
    return runCgpaScaleMigration(parsed);
  } catch (error) {
    console.error('Error initializing storage:', error);
    return INITIAL_STUDENTS;
  }
};

/**
 * Fetches all students from LocalStorage.
 */
export const getStudents = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      return initializeStorage();
    }
    const parsed = JSON.parse(data);
    return runCgpaScaleMigration(parsed);
  } catch (error) {
    console.error('Error fetching students:', error);
    return INITIAL_STUDENTS;
  }
};

/**
 * Retrieves a single student by id.
 */
export const getStudentById = (id) => {
  const students = getStudents();
  return students.find((s) => String(s.id) === String(id)) || null;
};

/**
 * Checks if a registration number is already in use by another student.
 */
export const isRegNumberTaken = (regNumber, excludeId = null) => {
  if (!regNumber) return false;
  const students = getStudents();
  const normalizedReg = regNumber.trim().toUpperCase();
  return students.some(
    (s) =>
      s.registrationNumber.trim().toUpperCase() === normalizedReg &&
      (!excludeId || String(s.id) !== String(excludeId))
  );
};

/**
 * Adds a new student record to LocalStorage.
 */
export const addStudent = (studentData) => {
  const students = getStudents();

  // Validate duplicate registration number
  if (isRegNumberTaken(studentData.registrationNumber)) {
    throw new Error(
      `Registration number "${studentData.registrationNumber}" is already assigned to another student.`
    );
  }

  // Ensure CGPA is formatted and within 0-10
  let formattedGpa = "8.50";
  if (studentData.gpa !== undefined && studentData.gpa !== null && studentData.gpa !== '') {
    const val = parseFloat(studentData.gpa);
    if (!isNaN(val)) {
      formattedGpa = Math.min(10, Math.max(0, val)).toFixed(2);
    }
  }

  const newStudent = {
    ...studentData,
    id: `stu-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    registrationNumber: studentData.registrationNumber.trim().toUpperCase(),
    admissionDate: studentData.admissionDate || new Date().toISOString().split('T')[0],
    status: studentData.status || 'Active',
    gpa: formattedGpa,
    city: studentData.city || 'Bengaluru',
    state: studentData.state || 'Karnataka',
    postalCode: studentData.postalCode || '560001',
    country: studentData.country || 'India'
  };

  const updatedStudents = [newStudent, ...students];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStudents));
  return newStudent;
};

/**
 * Updates an existing student record in LocalStorage.
 */
export const updateStudent = (id, updatedFields) => {
  const students = getStudents();
  const index = students.findIndex((s) => String(s.id) === String(id));

  if (index === -1) {
    throw new Error('Student not found.');
  }

  // Validate registration number uniqueness if it changed
  if (
    updatedFields.registrationNumber &&
    isRegNumberTaken(updatedFields.registrationNumber, id)
  ) {
    throw new Error(
      `Registration number "${updatedFields.registrationNumber}" is already in use.`
    );
  }

  let formattedGpa = students[index].gpa;
  if (updatedFields.gpa !== undefined && updatedFields.gpa !== null && updatedFields.gpa !== '') {
    const val = parseFloat(updatedFields.gpa);
    if (!isNaN(val)) {
      formattedGpa = Math.min(10, Math.max(0, val)).toFixed(2);
    }
  }

  const updatedStudent = {
    ...students[index],
    ...updatedFields,
    gpa: formattedGpa,
    registrationNumber: updatedFields.registrationNumber
      ? updatedFields.registrationNumber.trim().toUpperCase()
      : students[index].registrationNumber
  };

  students[index] = updatedStudent;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  return updatedStudent;
};

/**
 * Deletes a student by ID.
 */
export const deleteStudent = (id) => {
  const students = getStudents();
  const filtered = students.filter((s) => String(s.id) !== String(id));
  if (filtered.length === students.length) {
    throw new Error('Student not found for deletion.');
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
};

/**
 * Reset storage back to sample dataset.
 */
export const resetToSampleData = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STUDENTS));
  localStorage.setItem(MIGRATION_KEY, 'true');
  return INITIAL_STUDENTS;
};
