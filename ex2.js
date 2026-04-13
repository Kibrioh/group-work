let students = [
  { name: "Aline", score: 78 },
  { name: "Brian", score: 91 },
  { name: "Cynthia", score: 85 },
  { name: "David", score: 91 }
];

let topStudent = students[0];

for (let i = 1; i < students.length; i++) {
  if (students[i].score > topStudent.score) {
    topStudent = students[i];
  }
}

console.log(`${topStudent.name} - ${topStudent.score}`);