/*
### Reverse a string

Write a function that takes a string and returns its characters in reverse order.

function reverseString(input: string): string {
  // your code here
}

Examples:

reverseString("hello") // "olleh"
reverseString("")      // ""
reverseString("a")     // "a"

How would you implement it?
*/

function reverseString(inputStr: string): string {
  return inputStr.split('').reverse().join('')
}

// This solution handles UTF-16 inputs more gracefully, e.g. "A😄B"
function reverseString2(inputStr: string): string {
  return [...inputStr].reverse().join('')
}

// A few tests to confirm it works
/*
console.log(reverseString('hello'))
console.log(reverseString(''))
console.log(reverseString('a'))
console.log(reverseString2('A😄B'))
*/

console.log(reverseString('héctor'))
console.log(reverseString2('héctor'))
