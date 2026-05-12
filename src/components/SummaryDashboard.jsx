import React from 'react';
import { calculateCGPA } from '../utils/calculations';

export default function SummaryDashboard({ originalTerms, currentTerms }) {
  const originalCGPA = calculateCGPA(originalTerms);
  const currentCGPA = calculateCGPA(currentTerms);
  
  const isImproved = parseFloat(currentCGPA) > parseFloat(originalCGPA);

  return (
    <div className="summary-dashboard">
      <div className="summary-card original">
        <h3>Original CGPA</h3>
        <div className="cgpa-value">{originalCGPA}</div>
      </div>
      
      <div className="summary-arrow">
        {isImproved ? '🚀' : '➡️'}
      </div>

      <div className={`summary-card current ${isImproved ? 'highlight' : ''}`}>
        <h3>Estimated CGPA</h3>
        <div className="cgpa-value">{currentCGPA}</div>
        {isImproved && (
          <div className="improvement-badge">
            +{(parseFloat(currentCGPA) - parseFloat(originalCGPA)).toFixed(2)}
          </div>
        )}
      </div>
    </div>
  );
}
