// Task-2:
// Count how many times a string has the letter a or A

let sentence =
  "A apple a day keeps the doctor away, but JavaScript array and object are amazing!";
let countA = 0;
let count_a = 0;
for (let i = 0; i < sentence.length; i++) {
  if (sentence[i] === "a") {
    count_a++;
  } else if (sentence[i] === "A") {
    countA++;
  }
}
console.log("Capital letter A : ", countA);
console.log("Small letter a : ", count_a);
