import React from 'react';
import { Clock, Calendar, BookOpen, Award } from 'lucide-react';
import Card from './Card';
import CustomDropdown from './CustomDropdown';

const StudentCard = ({ student, onStatusChange }) => {
  return (
    <Card className="student-card">
      <div className="student-content">
        {/* Profile Icon */}
        <div className="student-avatar">
          {student.profileIcon}
        </div>
        
        {/* Student Info */}
        <div className="student-info">
          <h3 className="student-name">
            {student.name}
          </h3>
          
          {/* Badges */}
          <div className="student-badges">
            {student.badges.map((badge, index) => (
              <span key={index} className="badge">
                <Award style={{ width: '12px', height: '12px' }} />
                {badge}
              </span>
            ))}
          </div>
          
          {/* Curriculum */}
          <div className="student-detail">
            <BookOpen style={{ width: '16px', height: '16px' }} className="student-detail-icon" />
            <span>{student.curriculum}</span>
          </div>
          
          {/* Last Review Date */}
          <div className="student-detail">
            <Calendar style={{ width: '16px', height: '16px' }} className="student-detail-icon" />
            <span>Last review: {new Date(student.lastReviewDate).toLocaleDateString()}</span>
          </div>
        </div>
        
        {/* Status Selector */}
        <div>
          <CustomDropdown
            id={`student-status-${student.id}`}
            name={`student-status-${student.id}`}
            ariaLabel={`Select attendance status for ${student.name}`}
            value={student.status}
            onChange={(newStatus) => {
              console.log('Status changed:', student.id, newStatus);
              onStatusChange(student.id, newStatus);
            }}
            options={[
              { value: 'present', label: 'Present' },
              { value: 'late', label: 'Late' },
              { value: 'absent', label: 'Absent' },
              { value: 'excused', label: 'Excused' }
            ]}
            className={`status-selector status-${student.status}`}
            style={{
              cursor: 'pointer',
              outline: 'none'
            }}
          />
        </div>
      </div>
    </Card>
  );
};

export default StudentCard;
