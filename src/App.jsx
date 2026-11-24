import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './pages/Home';
import Student from './pages/Student';
import StudentDetails from './pages/StudentDetails';
import About from './pages/About';
import NotFound from './pages/NotFound';
import { getStudents, initializeStorage } from './utils/storage';

export function App() {
  // Theme state: defaults to light or saved preference
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('edupulse_theme') || 'light';
  });

  // Track student count for sidebar badge
  const [studentCount, setStudentCount] = useState(10);

  // Initialize storage on mount
  useEffect(() => {
    const list = initializeStorage();
    setStudentCount(list.length);
  }, []);

  // Sync theme changes to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('edupulse_theme', theme);
  }, [theme]);

  const toggleTheme = (preferred) => {
    if (preferred) {
      setTheme(preferred);
    } else {
      setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    }
  };

  const handleDataChanged = () => {
    const current = getStudents();
    setStudentCount(current.length);
  };

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route
            element={
              <DashboardLayout
                theme={theme}
                onToggleTheme={toggleTheme}
                studentCount={studentCount}
                onDataChanged={handleDataChanged}
              />
            }
          >
            <Route index element={<Home />} />
            <Route path="students" element={<Student />} />
            <Route path="students/:id" element={<StudentDetails />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
