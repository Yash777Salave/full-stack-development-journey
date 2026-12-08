// Palindrome Checker. Write a function isPalindrome(str) that checks whether
// a passed string reads the same backward as forward (ignoring spaces and capitalization).
// • Example: isPalindrome("Racecar")

// function isPalindrome(str) {
//   let revStr = str.toLowerCase().split("").reverse().join("");

//   return revStr === str.toLowerCase();
// }
// let checkPalindrome = isPalindrome("racecar");
// console.log(checkPalindrome);

// ---------------------------------------------------------------------

// Find the Longest Word. Create a function findLongestWord(sentence)
// that accepts a string of words and returns the longest words in the sentence.
// • Example: findLongestWord("JavaScript functions are powerful") → "JavaScript"

// function findLongestWord(str) {
//   let strCollection = str.split(" ");

//   let longestWord = strCollection[0];
//   let longestWords = [];

//   for (let i = 0; i < strCollection.length; i++) {
//     if (longestWord.length < strCollection[i].length) {
//       longestWords.push(strCollection[i]);
//     } else if (longestWord.length == strCollection[i].length) {
//       longestWords.push(strCollection[i]);
//     }
//   }
//   return longestWords;
// }
// let longestWords = findLongestWord("JavaScript functions areeeeeee powerfulll");
// console.log("longestWords---> ", longestWords);

// ----------------------------------------------------------------

// Array Filter. Write a function getPositiveNumbers(arr)
// that takes an array of numbers and returns a new array containing only numbers greater than 0.

let arr = [12, -5, 8, -19, 3, -1, 0, 24, -14, 7];
function getPositiveNumbers(arr) {
  let positiveNumbers = [];
  for (let number of arr) {
    if (number >= 0) {
      positiveNumbers.push(number);
    }
  }
  return positiveNumbers;
}
let numbers = getPositiveNumbers(arr);
console.log("positive numbers", numbers);
