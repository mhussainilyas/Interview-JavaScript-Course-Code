// =======================================
//   Does Every Function Form a Closure?
// =======================================
// Answer = NOT

function greet() {
  console.log("Muhammad Hussain");
}

greet();

// =================================================================
//   Is the lexical relationship established at function creation?
// =================================================================
// Answer = YES

let num_value = 10;

function addNumber(n) {
  num_value = num_value + n;
}

addNumber(100);
console.log(num_value);

// =============================================
//   not a classic surviving-closure scenario.
// =============================================

function outer() {
  let message = "Hello";

  function inner() {
    console.log(message);
  }

  inner();
}

outer();

// ============================================
//   The classic observable closure behavior.
// ============================================

function outer_func() {
  let message = "Hello";

  function inner_func() {
    console.log(message);
  }

  return inner_func;
}

const result = outer_func();
result();

// ================================================================
//   Does Closure Only Happen When an Inner Function Is Returned?
// ================================================================
// Answer = NOT

let dhimka_func;

function outer_function() {
  let message = "Hello";

  function inner_function() {
    console.log(message);
  }

  dhimka_func = inner_function;
}

outer_function();

dhimka_func();
// dhimka_func = null;
