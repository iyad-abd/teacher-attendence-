import React, { useState, useEffect } from 'react';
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
  const [circleStudents, setCircleStudents] = useState([]);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [savedAttendance, setSavedAttendance] = useState({}); // Track saved attendance per circle

  // Filter students when current circle changes
  useEffect(() => {
    const filteredStudents = allStudents.filter(student => student.circleId === currentCircle.id);
    setCircleStudents(filteredStudents);
  }, [currentCircle, allStudents]);

  // Save current circle's attendance
  const saveAttendanceForCircle = (circleId) => {
    const currentStudents = allStudents.filter(student => student.circleId === circleId);
    const attendanceData = currentStudents.map(student => ({
      id: student.id,
      status: student.status
    }));
    
    setSavedAttendance(prev => ({
      ...prev,
      [circleId]: attendanceData
    }));
    
    // Show success message
    setAttendanceRegistered(true);
    setTimeout(() => {
      setAttendanceRegistered(false);
    }, 3000);
  };

  // Check if current circle has unsaved changes
  const hasUnsavedChanges = () => {
    const currentStudents = allStudents.filter(student => student.circleId === currentCircle.id);
    const savedData = savedAttendance[currentCircle.id] || [];
    
    if (savedData.length === 0) {
      // If no saved data, check if any students are not "present"
      return currentStudents.some(student => student.status !== 'present');
    }
    
    // Compare current statuses with saved statuses
    return currentStudents.some(student => {
      const savedStudent = savedData.find(s => s.id === student.id);
      return !savedStudent || savedStudent.status !== student.status;
    });
  };

  // Reset attendance statuses when switching circles (only when explicitly requested)
  const resetAttendanceForCircle = (circleId) => {
    setAllStudents(prev => 
      prev.map(student => 
        student.circleId === circleId 
          ? { ...student, status: 'present' } // Reset to present
          : student
      )
    );
    // Clear saved attendance for this circle
    setSavedAttendance(prev => {
      const newState = { ...prev };
      delete newState[circleId];
      return newState;
    });
  };

  const handleStatusChange = (studentId, newStatus) => {
    console.log('TeacherInterface: Status change requested:', studentId, newStatus);
    
    // Update the main students state
    setAllStudents(prev => {
      const updated = prev.map(student => 
        student.id === studentId 
          ? { ...student, status: newStatus }
          : student
      );
      return updated;
    });
    
    // Update the local circle students state
    setCircleStudents(prev => {
      const updated = prev.map(student => 
        student.id === studentId 
          ? { ...student, status: newStatus }
          : student
      );
      console.log('Updated students:', updated);
      return updated;
    });
  };



  const getAttendanceStats = () => {
    const stats = {
      present: circleStudents.filter(s => s.status === 'present').length,
      late: circleStudents.filter(s => s.status === 'late').length,
      absent: circleStudents.filter(s => s.status === 'absent').length,
      excused: circleStudents.filter(s => s.status === 'excused').length
    };
    return stats;
  };

  const stats = getAttendanceStats();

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
            onClick={() => setShowMobileMenu(!showMobileMenu)}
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 className="content-title">Students</h3>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                {/* Save Status Indicator */}
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  background: hasUnsavedChanges() ? 'rgba(239, 68, 68, 0.2)' : 'rgba(34, 197, 94, 0.2)',
                  border: `1px solid ${hasUnsavedChanges() ? 'rgba(239, 68, 68, 0.5)' : 'rgba(34, 197, 94, 0.5)'}`,
                  color: hasUnsavedChanges() ? '#ef4444' : '#22c55e',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: hasUnsavedChanges() ? '#ef4444' : '#22c55e',
                    animation: hasUnsavedChanges() ? 'pulse 2s infinite' : 'none'
                  }}></div>
                  {hasUnsavedChanges() ? 'Unsaved Changes' : 'All Saved'}
                </div>
                
                <Button
                  onClick={() => saveAttendanceForCircle(currentCircle.id)}
                  variant="success"
                  size="small"
                  disabled={!hasUnsavedChanges()}
                  style={{
                    opacity: hasUnsavedChanges() ? 1 : 0.6,
                    cursor: hasUnsavedChanges() ? 'pointer' : 'not-allowed'
                  }}
                >
                  Save Attendance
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
