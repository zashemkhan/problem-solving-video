function findEvenNumbers(arr) {
  let evens = [];

  for (let num of arr) {
    if (num % 2 === 0) {
      evens.push(num);
    }
  }
  console.log("Even Numbers: ",evens)
  return evens
  
}
findEvenNumbers([1,2,3,4,5,6])