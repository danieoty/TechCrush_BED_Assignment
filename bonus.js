function summarizeStudent(students) {
  return students.map(student => {
    let grade;
    
    
    if (student.score >= 90) {
      grade = 'A';
    } else if (student.score >= 80) {
      grade = 'B';
    } else if (student.score >= 70) {
      grade = 'C';
    } else if (student.score >= 60) {
      grade = 'D';
    } else {
      grade = 'F';
    }


    return student.name + " scored " + student.score + " — Grade: " + grade;
  });
}

const studentList = [
  { name: 'Amara', score: 88 },
  { name: 'Leo', score: 92 },
  { name: 'Sam', score: 74 }
];

console.log(summarizeStudent(studentList));
