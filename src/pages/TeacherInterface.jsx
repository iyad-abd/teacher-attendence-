import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Users, 
  XCircle, 
  Clock, 
  UserCheck,
  Menu,
  X
} from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import StudentCard from '../components/StudentCard';
import CircleCard from '../components/CircleCard';
import CustomDropdown from '../components/CustomDropdown';

import { students, teacherCircles } from '../data/students';

const TeacherInterface = () => {
  const [currentCircle, setCurrentCircle] = useState(teacherCircles[0]);
  const [allStudents, setAllStudents] = useState(students);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [savedAttendance, setSavedAttendance] = useState({}); // Track saved attendance per circle
  const [isLoading, setIsLoading] = useState(false);

  // Memoize filtered students to avoid recalculation on every render
  const circleStudents = useMemo(() => {
    return allStudents.filter(student => student.circleId === currentCircle.id);
  }, [allStudents, currentCircle.id]);

  // Memoize attendance stats to avoid recalculation on every render
  const stats = useMemo(() => {
    return {
      present: circleStudents.filter(s => s.status === 'present').length,
      late: circleStudents.filter(s => s.status === 'late').length,
      absent: circleStudents.filter(s => s.status === 'absent').length,
      excused: circleStudents.filter(s => s.status === 'excused').length
    };
  }, [circleStudents]);

  // Memoize unsaved changes check to avoid recalculation
  const hasUnsavedChanges = useMemo(() => {
    const savedData = savedAttendance[currentCircle.id] || [];
    
    if (savedData.length === 0) {
      return circleStudents.some(student => student.status !== 'present');
    }
    
    return circleStudents.some(student => {
      const savedStudent = savedData.find(s => s.id === student.id);
      return !savedStudent || savedStudent.status !== student.status;
    });
  }, [circleStudents, savedAttendance, currentCircle.id]);

  // Save current circle's attendance - memoized callback
  const saveAttendanceForCircle = useCallback(async (circleId) => {
    setIsLoading(true);
    
    // Simulate API call delay (remove this in production)
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const currentStudents = allStudents.filter(student => student.circleId === circleId);
    const attendanceData = currentStudents.map(student => ({
      id: student.id,
      status: student.status
    }));
    
    setSavedAttendance(prev => ({
      ...prev,
      [circleId]: attendanceData
    }));
    
    setIsLoading(false);
  }, [allStudents]);

  // Reset attendance statuses - memoized callback
  const resetAttendanceForCircle = useCallback((circleId) => {
    setAllStudents(prev => 
      prev.map(student => 
        student.circleId === circleId 
          ? { ...student, status: 'present' }
          : student
      )
    );
    
    setSavedAttendance(prev => {
      const newState = { ...prev };
      delete newState[circleId];
      return newState;
    });
  }, []);

  // Handle status change - memoized callback
  const handleStatusChange = useCallback((studentId, newStatus) => {
    setAllStudents(prev => 
      prev.map(student => 
        student.id === studentId 
          ? { ...student, status: newStatus }
          : student
      )
    );
  }, []);





  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          {/* Logo and Title */}
          <div className="logo">
            <div className="logo-icon">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div className="logo-text">
              <h1>Teacher Interface</h1>
              <p>Manage your circles & students</p>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={useCallback(() => setShowMobileMenu(prev => !prev), [])}
            className="mobile-menu-btn"
            style={{
              padding: '8px',
              borderRadius: '6px',
              color: 'rgba(255, 255, 255, 0.7)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.color = 'rgba(255, 255, 255, 0.9)';
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = 'rgba(255, 255, 255, 0.7)';
              e.target.style.background = 'none';
            }}
          >
            {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      <div className="main-container">
        {/* Sidebar - Teacher Circles */}
        <div className="sidebar animate-slide-in-up">
          <h2 className="sidebar-title">Your Circles</h2>
          <div>
            {teacherCircles.map((circle, index) => (
              <div
                key={circle.id}
                style={{ animationDelay: `${index * 0.1}s` }}
                className="animate-slide-in-up"
              >
                <CircleCard
                  circle={circle}
                  isActive={currentCircle.id === circle.id}
                  onClick={() => setCurrentCircle(circle)}
                  hasSavedAttendance={!!savedAttendance[circle.id]}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Circle Header */}
          <div className="content-header">
            <h2 className="content-title">
              {currentCircle.name}
            </h2>
            <p className="content-subtitle">
              {currentCircle.subject} • {currentCircle.studentCount} students
            </p>
          </div>

          {/* Attendance Statistics */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)' }}>
                <Users className="w-10 h-10 text-white" />
              </div>
              <p className="stat-number" style={{ color: '#22c55e' }}>{stats.present}</p>
              <p className="stat-label" style={{ color: '#16a34a' }}>Present</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #eab308, #ca8a04)' }}>
                <Clock className="w-10 h-10 text-white" />
              </div>
              <p className="stat-number" style={{ color: '#eab308' }}>{stats.late}</p>
              <p className="stat-label" style={{ color: '#ca8a04' }}>Late</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)' }}>
                <XCircle className="w-10 h-10 text-white" />
              </div>
              <p className="stat-number" style={{ color: '#ef4444' }}>{stats.absent}</p>
              <p className="stat-label" style={{ color: '#dc2626' }}>Absent</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #3b82f6, #2563eb)' }}>
                <UserCheck className="w-10 h-10 text-white" />
              </div>
              <p className="stat-number" style={{ color: '#3b82f6' }}>{stats.excused}</p>
              <p className="stat-label" style={{ color: '#2563eb' }}>Excused</p>
            </div>
          </div>

          {/* Students List */}
          <div>
            <div className="students-header">
              <h3 className="content-title">Students</h3>
              <div className="students-actions">
                {/* Save Status Indicator */}
                <div className="save-status-indicator" style={{ 
                  background: isLoading ? 'rgba(59, 130, 246, 0.2)' : (hasUnsavedChanges ? 'rgba(239, 68, 68, 0.2)' : 'rgba(34, 197, 94, 0.2)'),
                  border: `1px solid ${isLoading ? 'rgba(59, 130, 246, 0.5)' : (hasUnsavedChanges ? 'rgba(239, 68, 68, 0.5)' : 'rgba(34, 197, 94, 0.5)')}`,
                  color: isLoading ? '#3b82f6' : (hasUnsavedChanges ? '#ef4444' : '#22c55e')
                }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: isLoading ? '#3b82f6' : (hasUnsavedChanges ? '#ef4444' : '#22c55e'),
                    animation: isLoading ? 'pulse 1s infinite' : (hasUnsavedChanges ? 'pulse 2s infinite' : 'none')
                  }}></div>
                  {isLoading ? 'Saving...' : (hasUnsavedChanges ? 'Unsaved Changes' : 'All Saved')}
                </div>
                
                <Button
                  onClick={() => saveAttendanceForCircle(currentCircle.id)}
                  variant="success"
                  size="small"
                  disabled={!hasUnsavedChanges || isLoading}
                  style={{
                    opacity: hasUnsavedChanges && !isLoading ? 1 : 0.6,
                    cursor: hasUnsavedChanges && !isLoading ? 'pointer' : 'not-allowed'
                  }}
                >
                  {isLoading ? 'Saving...' : 'Save Attendance'}
                </Button>
                
                <Button
                  onClick={() => resetAttendanceForCircle(currentCircle.id)}
                  variant="secondary"
                  size="small"
                >
                  Reset Attendance
                </Button>
              </div>
            </div>
            
            <div>
              {circleStudents.map((student, index) => (
                <div
                  key={student.id}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  className="animate-slide-in-up"
                >
                  <StudentCard
                    student={student}
                    onStatusChange={handleStatusChange}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      

      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div className="mobile-overlay" style={{ display: 'block' }}>
          <div className={`mobile-menu ${showMobileMenu ? 'open' : ''}`}>
            <div className="mobile-menu-header">
              <h3 className="mobile-menu-title">Circles</h3>
              <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.7)', margin: '8px 0 0 0' }}>
                Current: {currentCircle.name}
              </p>
              <button
                onClick={() => setShowMobileMenu(false)}
                className="mobile-menu-close"
              >
                <X />
              </button>
            </div>
            <div>
              {teacherCircles.map((circle) => (
                <div
                  key={circle.id}
                  onClick={() => {
                    setCurrentCircle(circle);
                    setShowMobileMenu(false);
                  }}
                  className={`mobile-menu-item ${
                    currentCircle.id === circle.id ? 'active' : ''
                  }`}
                >
                  <h4 style={{ fontWeight: '500' }}>{circle.name}</h4>
                  <p style={{ fontSize: '14px' }}>{circle.subject}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherInterface;
