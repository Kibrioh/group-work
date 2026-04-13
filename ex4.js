//Declare a variable for the array
let numbers = [4, 9, 2, 11, 7, 15, 3];

//Loop through to print the numbers that meet the condition
for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > numbers[i - 1]) {
    console.log(numbers[i]);
  }
}

