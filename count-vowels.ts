/*
### Count the vowels

Write a function that returns how many vowels (a, e, i, o, u) are in a string.
Treat uppercase and lowercase letters the same.

function countVowels(input: string): number {
  // your code here
}

Examples:

countVowels("hello")      // 2
countVowels("TypeScript") // 2
countVowels("rhythm")     // 0
countVowels("")           // 0
*/

const VOWELS = ['a', 'A', 'e', 'E', 'i', 'I', 'o', 'O', 'u', 'U']

/* Alternatively, I can simply lowercase the entire input string, and it will make it so that I don't have to track uppercase variant as well */
const VOWELS2 = ['a', 'e', 'i', 'o', 'u']

function countVowels(input: string): number {
  let count = 0
  
  input.split('').forEach((key) => {
    if (VOWELS.includes(key)) count++
  })

  return count
}

function countVowels2(input: string): number {
  // lowercase the entire input string
  lowerCasedInput = input.toLowerCase()
  let count = 0
  
  lowerCasedInput.split('').forEach((key) => {
    if (VOWELS2.includes(key)) count++
  })

  return count

}

console.log(countVowels('hector'))
console.log(countVowels('monica'))

console.log(countVowels("hello"))      // 2
console.log(countVowels("TypeScript")) // 2
console.log(countVowels("rhythm"))    // 0
console.log(countVowels(""))           // 0

console.log('--------')

console.log(countVowels2("hello"))      // 2
console.log(countVowels2("TypeScript")) // 2
console.log(countVowels2("rhythm"))    // 0
console.log(countVowels2(""))           // 0

console.log('---------')

