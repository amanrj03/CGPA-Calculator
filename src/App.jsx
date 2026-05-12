import React, { useState, useEffect } from 'react';
import { initialTermData } from './data/courseData';
import TermCard from './components/TermCard';
import SummaryDashboard from './components/SummaryDashboard';

function App() {
  const [originalTerms, setOriginalTerms] = useState([]);
  const [terms, setTerms] = useState([]);

  useEffect(() => {
    // Initialize state with original data, adding isImproved flags
    const initializedData = initialTermData.map(term => ({
      ...term,
      courses: term.courses.map(course => ({
        ...course,
        isImproved: false,
        originalGrade: course.grade
      }))
    }));
    setOriginalTerms(JSON.parse(JSON.stringify(initializedData)));
    setTerms(initializedData);
  }, []);

  const handleGradeChange = (termId, courseId, newGrade) => {
    setTerms(prevTerms => 
      prevTerms.map(term => {
        if (term.id !== termId) return term;
        return {
          ...term,
          courses: term.courses.map(course => {
            if (course.id !== courseId) return course;
            return {
              ...course,
              grade: newGrade,
              isImproved: newGrade !== course.originalGrade
            };
          })
        };
      })
    );
  };

  const handleAddCourse = (termId, newCourse) => {
    setTerms(prevTerms => 
      prevTerms.map(term => {
        if (term.id !== termId) return term;
        return {
          ...term,
          courses: [...term.courses, newCourse]
        };
      })
    );
    // Also update original to reflect the structural change, but keeping the current newGrade as original
    setOriginalTerms(prevTerms => 
      prevTerms.map(term => {
        if (term.id !== termId) return term;
        return {
          ...term,
          courses: [...term.courses, { ...newCourse, originalGrade: newCourse.grade }]
        };
      })
    );
  };

  const handleDeleteCourse = (termId, courseId) => {
    setTerms(prevTerms => 
      prevTerms.map(term => {
        if (term.id !== termId) return term;
        return {
          ...term,
          courses: term.courses.filter(c => c.id !== courseId)
        };
      })
    );
    setOriginalTerms(prevTerms => 
      prevTerms.map(term => {
        if (term.id !== termId) return term;
        return {
          ...term,
          courses: term.courses.filter(c => c.id !== courseId)
        };
      })
    );
  };

  const handleAddTerm = () => {
    const newTermNumber = terms.length + 1;
    const newTerm = {
      id: `term-${Date.now()}`,
      name: `Term ${newTermNumber}: New`,
      courses: []
    };
    setTerms([...terms, newTerm]);
    setOriginalTerms([...originalTerms, JSON.parse(JSON.stringify(newTerm))]);
  };

  const handleDeleteTerm = (termId) => {
    setTerms(terms.filter(t => t.id !== termId));
    setOriginalTerms(originalTerms.filter(t => t.id !== termId));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>CGPA & TGPA Improvement Calculator</h1>
        <p>Plan your academic comeback ✨</p>
      </header>

      <SummaryDashboard originalTerms={originalTerms} currentTerms={terms} />

      <main className="terms-container">
        {terms.map(term => (
          <TermCard 
            key={term.id} 
            term={term} 
            onGradeChange={handleGradeChange}
            onAddCourse={handleAddCourse}
            onDeleteCourse={handleDeleteCourse}
            onDeleteTerm={handleDeleteTerm}
          />
        ))}
      </main>
      
      <div className="add-term-container">
        <button className="add-term-btn" onClick={handleAddTerm}>
          + Add New Term
        </button>
      </div>
    </div>
  );
}

export default App;
