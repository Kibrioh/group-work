let numbers = [2, 4, 7, 2, 9, 4, 10, 7, 7];
let numDup = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers.indexOf(numbers[i]) !== i && !numDup.includes(numbers[i])) {
    numDup.push(numbers[i]);
  }
}

console.log(numDup);