// ===============================
//   Example Without Memoization
// ===============================

console.time();

function square(num) {
  console.log("Calculating...");
  return num * num;
}

console.log(square(5)); // Calculating... 25
console.log(square(5)); // Calculating... 25
console.log(square(5)); // Calculating... 25

console.timeEnd();

// ============================
//   Example With Memoization
// ============================

console.time();

function memoizeSquare() {
  let cache = {};

  return function (num) {
    if (num in cache) {
      console.log("Getting from cache...");
      return cache[num];
    }

    console.log("Calculating...");
    cache[num] = num * num;

    return cache[num];
  };
}

const square = memoizeSquare();

console.log(square(5)); // Calculating... 25
console.log(square(5)); // Getting from cache... 25
console.log(square(5)); // Getting from cache... 25

console.timeEnd();
