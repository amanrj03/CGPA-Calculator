import React from 'react';
import { availableGrades } from '../data/gradePoints';

export default function CourseRow({ course, onGradeChange, onDelete }) {
  return (
    <div className={`course-row ${course.isImproved ? 'improved' : ''}`}>
      <div className="course-info">
        <div className="course-code-title">
          <span className="course-code">{course.code}</span>
          <span className="course-title">{course.name}</span>
        </div>
        <div className="course-credit">Credit: {parseFloat(course.credit).toFixed(2)}</div>
      </div>
      <div className="course-actions">
        <select 
          value={course.grade} 
          onChange={(e) => onGradeChange(course.id, e.target.value)}
          className={`grade-select ${course.isImproved ? 'improved-select' : ''}`}
        >
          {availableGrades.map(g => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <button className="delete-btn" onClick={() => onDelete(course.id)} title="Delete Course">
          ✕
        </button>
      </div>
    </div>
  );
}
