// Task-1:
// Count how many times a string has the letter a

let sentence = "JavaScript is a powerful language";
let count = 0;
//console.log(sentence.length);
for (let i = 0; i < sentence.length; i++) {
  if (sentence[i] === "a") {
    count++;
  }
}
console.log("The letter a appears " + count + " times");
