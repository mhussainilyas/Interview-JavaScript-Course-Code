const user = {
  name: "Hussain",
  showName: function () {
    console.log(this.name);
  },
};

user.showName();

// ===================
//   Non-Strict Mode
// ===================

function show() {
  console.log(this);
}

show(); // window (in browser)

// ===============
//   Strict Mode
// ===============

("use strict");

function show() {
  console.log(this);
}

show(); // undefined
