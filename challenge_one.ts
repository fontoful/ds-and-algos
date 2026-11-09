/*
  Two Sum

  Write a TypeScript function that takes an array of numbers and a target number, and returns the
  indices of two different elements whose values add up to the target. Assume there’s exactly one
  valid pair, and you can’t use the same element twice.

  function twoSum(nums: number[], target: number): [number, number] {
    // your code here
  }

  Example: twoSum([2, 7, 11, 15], 9) returns [0, 1].
  Example2: twoSum([11, 7, 15, 30, 28, 2], 9) returns [0, 1].

  Note: I guess it returns a tuple, huh?
*/

function twoSum(num_arr: number[], target_num: number): [number, number] {
  // approach: iterate the entire array performing the following operation: target number - current iteration is found within the number array
  // if the answer is yes: we found the tuple

  // we're also going to make an attempt to leverage recursion here
  if (num_arr.length === 0) throw new Error('No valid pair found')

  // computation
  // first possible index
  const currentNumArrLastNumb = num_arr.length - 1
  const firstIndex = target_num - num_arr[currentNumArrLastNumb]
  const foundPairIdx = num_arr.slice(0, currentNumArrLastNumb).findIndex((num) => num === firstIndex)

  if (foundPairIdx !== -1) {
    return [foundPairIdx, currentNumArrLastNumb]
  }

  // invoke the same function again
  return twoSum(num_arr.slice(0, currentNumArrLastNumb), target_num)
}

console.log(twoSum([2, 7, 11, 15], 9))              // [0, 1] — complement at index 0
console.log(twoSum([11, 7, 15, 30, 28, 2], 9))      // [1, 5] — pair near opposite ends
console.log(twoSum([4, 1, 6, 3], 7))                 // [0, 3] — pair in the middle
console.log(twoSum([3, 8, 2, 5], 10))                // [1, 2] — duplicate-free pair
console.log(twoSum([5, 1, 5], 10))                   // [0, 2] — repeated values at different indices

