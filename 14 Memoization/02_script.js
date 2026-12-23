// =====================
//   Utility Functions
// =====================

function square(num) {
  return num ** 2;
}

function subtract(n1, n2) {
  return n1 - n2;
}

const user = {
  name: "Hussain",
  greet: function () {
    return this.name;
  },
};

// ===============
//   Memoization
// ===============

function memoize(func) {
  let cache = {};

  return function (...num) {
    let resultStr = JSON.stringify(num);

    if (Object.hasOwn(cache, resultStr)) {
      console.log("Getting from cache...");
      return cache[resultStr];
    }

    console.log("Calculating...");
    const result = func.call(this, ...num);
    cache[resultStr] = result;
    return result;
  };
}

// ==================
//   Implementation
// ==================

let memoizedSquare = memoize(square);
let memoizedSubtract = memoize(subtract);

user.memoizedGreet = memoize(user.greet);

document.querySelector("#btn").addEventListener("click", () => {
  console.time();
  console.log(memoizedSquare(5));
  console.timeEnd();
  console.time();
  console.log(memoizedSubtract(5, 2));
  console.timeEnd();
  console.time();
  console.log(user.memoizedGreet());
  console.timeEnd();
});
