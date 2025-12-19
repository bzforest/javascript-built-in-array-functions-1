const students = [
  { name: "John", score: 80 },
  { name: "Jane", score: 90 },
  { name: "Jim", score: 85 },
  { name: "Joan", score: 95 },
];

function getAverageStudentScore(students) {
  // Start coding here
  let total = students.reduce((sum, student) => sum + student.score,0);
  let average = total / students.length;
  console.log(average);
  
}

getAverageStudentScore(students); // Output: 87.5
