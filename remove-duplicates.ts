/*
  Remove duplicates
  Write a function that takes an array of numbers and returns a new array containing each number only once, keeping the original order.
  function removeDuplicates(numbers: number[]): number[] {
  // your code here
  }
  Examples:
  removeDuplicates([1, 2, 1, 3, 2]) // [1, 2, 3]
  removeDuplicates([4, 4, 4])       // [4]
  removeDuplicates([])              // []
*/

function removeDuplicates(numbers: number[]): number[] {
  return [...new Set(numbers)]
}

/* arrow function equivalente
const removeDuplicates = (numbers: number[]): number[] => [...new Set(numbers)]
*/

// Testing the solution
console.log(removeDuplicates([1, 2, 1, 3, 2])) // [1, 2, 3]
console.log(removeDuplicates([4, 4, 4])) // [4]
console.log(removeDuplicates([])) // []
