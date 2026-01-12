function findMax(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (num > max) {
      max = num;
    }
  }
  console.log("Max Number:", max);
  return max;
}

findMax([3, 5, 7, 2, 8, -1]);
