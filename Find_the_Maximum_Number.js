// Problem 04
function findLargestNumber(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}
// console.log(findLargestNumber([5, 1, 9, 9, 22]));