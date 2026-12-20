// ======================================
//   Example 1: Nested Regular Function
// ======================================

// const user = {
//   name: "Hussain",

//   show: function () {
//     console.log(this.name);

//     function inner() {
//       console.log(this.name);
//     }

//     inner();
//   },
// };

// user.show();

// ====================================
//   Example 2: Nested Arrow Function
// ====================================

// const user = {
//   name: "Hussain",

//   show: function () {
//     const inner = () => {
//       console.log(this.name);
//     };

//     inner();
//   },
// };

// user.show();

// =================================
//   Example 3: Using self or that
// =================================

// const user = {
//   name: "Hussain",

//   show: function () {
//     const self = this;

//     function inner() {
//       console.log(self.name);
//     }

//     inner();
//   },
// };

// user.show(); // Hussain

// ===============================================
//   Example 4: Binding this in Nested Functions
// ===============================================

const user = {
  name: "Hussain",

  show: function () {
    function inner() {
      console.log(this.name);
    }

    inner.bind(this)();
  },
};

user.show(); // Hussain
