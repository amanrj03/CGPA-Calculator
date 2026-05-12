import React, { useState } from 'react';
import CourseRow from './CourseRow';
import { calculateTGPA } from '../utils/calculations';
import { availableGrades } from '../data/gradePoints';

export default function TermCard({ term, onGradeChange, onAddCourse, onDeleteCourse, onDeleteTerm }) {
  const [isAdding, setIsAdding] = useState(false);
  const [newCourse, setNewCourse] = useState({ code: '', name: '', credit: 3, grade: 'A' });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (newCourse.code && newCourse.name && newCourse.credit) {
      onAddCourse(term.id, {
        id: `t${Date.now()}-c${Math.random()}`,
        ...newCourse,
        credit: parseFloat(newCourse.credit),
        isImproved: false,
        originalGrade: newCourse.grade
      });
      setIsAdding(false);
      setNewCourse({ code: '', name: '', credit: 3, grade: 'A' });
    }
  };

  const tgpa = calculateTGPA(term.courses);

  return (
    <div className="term-card">
      <div className="term-header">
        <div className="term-title-group">
          <h2 className="term-title">{term.name}</h2>
          <button className="delete-term-btn" onClick={() => onDeleteTerm(term.id)} title="Delete Term">🗑️</button>
        </div>
        <div className="term-tgpa">
          <span>TGPA:</span>
          <span className="tgpa-value">{tgpa}</span>
        </div>
      </div>

      <div className="courses-list">
        {term.courses.map(course => (
          <CourseRow 
            key={course.id} 
            course={course} 
            onGradeChange={(courseId, newGrade) => onGradeChange(term.id, courseId, newGrade)}
            onDelete={(courseId) => onDeleteCourse(term.id, courseId)}
          />
        ))}
      </div>

      {isAdding ? (
        <form className="add-course-form" onSubmit={handleAddSubmit}>
          <input 
            type="text" 
            placeholder="Course Code" 
            value={newCourse.code} 
            onChange={(e) => setNewCourse({...newCourse, code: e.target.value})} 
            required 
          />
          <input 
            type="text" 
            placeholder="Course Name" 
            value={newCourse.name} 
            onChange={(e) => setNewCourse({...newCourse, name: e.target.value})} 
            required 
          />
          <input 
            type="number" 
            step="0.5" 
            placeholder="Credits" 
            value={newCourse.credit} 
            onChange={(e) => setNewCourse({...newCourse, credit: e.target.value})} 
            required 
          />
          <select 
            value={newCourse.grade} 
            onChange={(e) => setNewCourse({...newCourse, grade: e.target.value})}
          >
            {availableGrades.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
          <div className="form-actions">
            <button type="submit" className="save-btn">Add</button>
            <button type="button" className="cancel-btn" onClick={() => setIsAdding(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <button className="add-course-btn" onClick={() => setIsAdding(true)}>
          + Add Course
        </button>
      )}
    </div>
  );
}
