// Task-3:
// Check whether a string contains all the vowels a, e, i, o, u
let sentence = "Education is the best way to learn";
let lowerSentence = sentence.toLocaleLowerCase();
if (
  lowerSentence.includes("a") &&
  lowerSentence.includes("e") &&
  lowerSentence.includes("i") &&
  lowerSentence.includes("o") &&
  lowerSentence.includes("u")
) {
  console.log("Yes, it contains all the vowels!");
} else {
  console.log("No, some vowels are missing.");
}
