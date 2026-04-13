let words = ["cat", "elephant", "dog", "giraffe", "sun", "notebook", "pen"];

let short = 0;
let medium = 0;
let long = 0;

for (let i = 0; i < words.length; i++) {
  if (words[i].length >= 1 && words[i].length <= 3) {
    short++;
  } else if (words[i].length >= 4 && words[i].length <= 6) {
    medium++;
  } else if (words[i].length > 6) {
    long++;
  }
}

console.log(`Short: ${short}`);
console.log(`Medium: ${medium}`);
console.log(`Long: ${long}`)