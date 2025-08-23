import React from 'react';
import { Users, BookOpen } from 'lucide-react';
import Card from './Card';

const CircleCard = ({ circle, isActive, onClick, hasSavedAttendance }) => {
  return (
    <div 
      className={`circle-card ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      <div className="circle-icon">
        <BookOpen className="w-10 h-10" />
      </div>
      <h3 className="circle-name">{circle.name}</h3>
      <div className="circle-stats">
        <Users className="w-4 h-4" />
        {circle.studentCount} students
      </div>
      <p className="circle-subject">{circle.subject}</p>
      
      {/* Saved Attendance Indicator */}
      {hasSavedAttendance && (
        <div className="saved-indicator" style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          background: '#22c55e',
          border: '2px solid white',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
        }}></div>
      )}
    </div>
  );
};

export default CircleCard;
