/*
### Check whether a string is a palindrome

Write a function that returns true if a string reads the same forward and backward.
For this challenge, compare the string exactly: uppercase and lowercase letters differ,
and spaces and punctuation count as characters.

function isPalindrome(input: string): boolean {
  // your code here
}

Examples:

isPalindrome("racecar") // true
isPalindrome("hello")   // false
isPalindrome("")        // true
isPalindrome("Racecar") // false
*/

function isPalindrome(input: string): boolean {
  // your code here
  const reversedStr = input.split('').reverse().join('')

  if (input === reversedStr) return true

  return false
}

/*
  Let's write the arrow function equivalent next:
  const isPalindrome = (input: string): boolean => {
    const reversedStr = input.split('').reverse().join('')
    if (input === reversedStr) return true
    return false
  }
*/

console.log(isPalindrome("racecar")) // true
console.log(isPalindrome("hello"))   // false
console.log(isPalindrome(""))        // true
console.log(isPalindrome("Racecar")) // false
