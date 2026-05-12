import { gradePoints } from '../data/gradePoints';

export function calculateTGPA(courses) {
  if (!courses || courses.length === 0) return 0;
  
  let totalPoints = 0;
  let totalCredits = 0;

  courses.forEach(course => {
    // If grade is not selected or missing, we can treat its points as 0 but wait, usually we skip or treat as 0
    const points = gradePoints[course.grade] || 0;
    const credit = parseFloat(course.credit) || 0;
    
    totalPoints += points * credit;
    totalCredits += credit;
  });

  if (totalCredits === 0) return 0;
  return (totalPoints / totalCredits).toFixed(2);
}

export function calculateCGPA(terms) {
  if (!terms || terms.length === 0) return 0;

  let totalPoints = 0;
  let totalCredits = 0;

  terms.forEach(term => {
    term.courses.forEach(course => {
      const points = gradePoints[course.grade] || 0;
      const credit = parseFloat(course.credit) || 0;
      
      totalPoints += points * credit;
      totalCredits += credit;
    });
  });

  if (totalCredits === 0) return 0;
  return (totalPoints / totalCredits).toFixed(2);
}
