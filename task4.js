// If a given string has either x, replace x by y. if the given string has X, replace it by Y.

// Hint: You should be able to check whether x or X exists. After that, search online how to replace a character in a string.

let myString = "Xylophone is exciting, but x-rays are extra powerful!";

let result = myString.replaceAll("x", "y");
result = result.replaceAll("X", "Y");

console.log("Before:", myString);
console.log("After :", result);

//loop use
let myString1 = "X-ray is eXtraordinary";
let result1 = "";

for (let i = 0; i < myString1.length; i++) {
  if (myString1[i] === "x") {
    result1 += "y";
  } else if (myString1[i] === "X") {
    result1 += "Y";
  } else {
    result1 += myString1[i];
  }
}

console.log(result1);
