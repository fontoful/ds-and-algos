/*
### Find the largest number

Write a function that returns the largest number in a non-empty array of numbers.

function findLargest(numbers: number[]): number {
  // your code here
}

Examples:

findLargest([3, 8, 2, 5])       // 8
findLargest([-10, -3, -20])    // -3
findLargest([7])                // 7
*/

// implementation variant #1
function findLargest(numbers: number[]): number {
  return numbers.sort((a, b) => b - a)[0]
}

// implementation variant #2
// Gotcha: For very large arrays, spreading
// all the values into Math.max can hit argument limits; a loop avoids that and
// leaves the input untouched too.
function findLargest2(numbers: number[]): number {
  return Math.max(...numbers)
}

// implementation variant #3
function findLargest3(numbers: number[]): number {
  let largest = numbers[0]

  for (const number of numbers) {
    if (number > largest) largest = number
  }

  return largest
}

console.log(findLargest3([3, 8, 2, 5]))       // 8
console.log(findLargest3([-10, -3, -20]))    // -3
console.log(findLargest3([7]))                // 7
