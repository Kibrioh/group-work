//Declare a variable for array
let words = ["cat", "elephant", "dog", "giraffe", "sun", "notebook", "pen"];

//Initialize the variables
let short = 0;
let medium = 0;
let long = 0;

//Loop through the array to check for the conditions
for (let i = 0; i < words.length; i++) {
  if (words[i].length >= 1 && words[i].length <= 3) {
    short++;
  } else if (words[i].length >= 4 && words[i].length <= 6) {
    medium++;
  } else if (words[i].length > 6) {
    long++;
  }
}

//Print the values of each variable
console.log(`Short: ${short}`);
console.log(`Medium: ${medium}`);
console.log(`Long: ${long}`)