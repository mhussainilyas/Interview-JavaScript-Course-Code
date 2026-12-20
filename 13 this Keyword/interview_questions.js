// ======================================
//   Question 1: Basic Implicit Binding
// ======================================

// const user = {
//     name: "Rahul",
//     greet() {
//         console.log(this.name);
//     }
// };
// user.greet();

// =======================================
//   Question 2: Losing Object Reference
// =======================================

// const user = {
//     name: "Rahul",
//     greet() {
//         console.log(this.name);
//     }
// };

// const fn = user.greet;
// fn();

// ===============================
//   Question 3: Nested Function
// ===============================

// const user = {
//     name: "Rahul",
//     greet() {
//         function inner() {
//             console.log(this);
//         }

//         inner();
//     }
// };
// user.greet();

// ==============================
//   Question 4: Arrow Function
// ==============================

// const user = {
//     name: "Rahul",

//     greet() {
//         const inner = () => {
//             console.log(this.name);
//         };

//         inner();
//     }
// };
// user.greet();

// =================================
//   Question 5: call() and bind()
// =================================

// const obj1 = { name: "Rahul" };
// const obj2 = { name: "Amit" };

// function greet() {
//     console.log(this.name);
// }

// const fn = greet.bind(obj1);

// fn.call(obj2);

// =========================================
//   Question 6: Arrow Function and call()
// =========================================

// const obj = {
//     name: "Rahul"
// };

// const greet = () => {
//     console.log(this);
// };

// greet.call(obj);

// ===============================================
//   Question 8: Object Method with setTimeout()
// ===============================================

// const user = {
//     name: "Rahul",

//     greet() {
//         setTimeout(function () {
//             console.log(this.name);
//         }, 1000);
//     }
// };

// user.greet();

// ====================================
//   Question 9: Tricky Object Method
// ====================================

// const user = {
//     name: "Rahul",

//     greet() {
//         return {
//             name: "Amit",

//             sayHello: () => {
//                 console.log(this.name);
//             }
//         };
//     }
// };

// user.greet().sayHello();

// ==================================
//   Question 10: Operator and this
// ==================================

// const user = {
//     name: "Rahul",

//     greet() {
//         return this;
//     }
// };

// console.log(user.greet() === user);
