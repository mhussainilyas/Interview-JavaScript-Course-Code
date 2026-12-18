function createCounter() {
  let count = 0;

  function increment() {
    count++;
  }

  function checkCountValue() {
    return count;
  }

  return {
    increment,
    checkCountValue,
  };
}

console.log("counter tool 1 : ");
const counterTools1 = createCounter();

console.log(counterTools1.checkCountValue());
counterTools1.increment();
console.log(counterTools1.checkCountValue());

console.log("counter tool 2:");
const counterTools2 = createCounter();
console.log(counterTools2.checkCountValue());
