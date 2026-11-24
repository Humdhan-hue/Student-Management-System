import { INITIAL_STUDENTS } from '../data/students';

const STORAGE_KEY = 'edupulse_students_data_v1';

/**
 * Initializes LocalStorage with seed data if not already present.
 */
export const initializeStorage = () => {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STUDENTS));
      return INITIAL_STUDENTS;
    }
    const parsed = JSON.parse(existing);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STUDENTS));
      return INITIAL_STUDENTS;
    }
    return parsed;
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
    return JSON.parse(data);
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

  const newStudent = {
    ...studentData,
    id: `stu-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    registrationNumber: studentData.registrationNumber.trim().toUpperCase(),
    admissionDate: studentData.admissionDate || new Date().toISOString().split('T')[0],
    status: studentData.status || 'Active'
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

  const updatedStudent = {
    ...students[index],
    ...updatedFields,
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
  return INITIAL_STUDENTS;
};
