// =====================================
//   Example 1: Using Regular Function
// =====================================

// const button = document.getElementById("btn");

// button.addEventListener("click", function () {
//   console.log(this);
// });

// ====================================
//   Example 2 - Using Arrow Function
// ====================================

const button = document.getElementById("btn");

button.addEventListener("click", () => {
  console.log(this);
});
