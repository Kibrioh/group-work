//Declare the variable for  stdents array
let students = [
  { name: "Aline", score: 80 },
  { name: "Brian", score: 45 },
  { name: "Cynthia", score: 90 },
  { name: "David", score: 50 },
  { name: "Emma", score: 30 }
];

//Declare an empty list
let passedStudents = [];

//Loop through the students array to check for the conditions
for (let i = 0; i < students.length; i++) {
  if (students[i].score >= 50) {
    passedStudents.push(`${students[i].name} passed`);
  }
}

//Print the students who meet the conditions
console.log(passedStudents);