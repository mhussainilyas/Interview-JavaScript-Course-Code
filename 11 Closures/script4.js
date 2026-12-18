function createCounter() {
  let count = 0;

  function increment() {
    count++;
    console.log(count);
  }

  function decrement() {
    count--;
    console.log(count);
  }

  count = 200;

  return {
    increment,
    decrement,
  };
}

const counterTool = createCounter();

counterTool.increment();
counterTool.increment();
counterTool.decrement();
