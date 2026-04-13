//Declare the variable for arrays
let students = [
  { name: "Aline", score: 78 },
  { name: "Brian", score: 91 },
  { name: "Cynthia", score: 85 },
  { name: "David", score: 91 }
];

//Initialize the array with the student at index 0
let topStudent = students[0];

//Loop through the array to compare students scores
for (let i = 1; i < students.length; i++) {
  if (students[i].score > topStudent.score) {
    topStudent = students[i];
  }
}

//Print the student with the highest score
console.log(`${topStudent.name} - ${topStudent.score}`);