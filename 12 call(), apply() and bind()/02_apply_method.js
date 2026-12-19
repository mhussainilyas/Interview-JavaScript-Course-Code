// ==============
//   Example 01
// ==============

const user = {
  name: "Hussain",
  age: 21,
  greet: function () {
    console.log(`${this.name} is ${this.age} years old.`);
  },
};

const newUser = {
  name: "Suleman",
  age: 22,
};

user.greet();
user.greet.apply(newUser);

// ==============
//   Example 02
// ==============

const user1 = {
  name: "HSN",
  age: 21,
};

const user2 = {
  name: "JVR",
  age: 17,
};

function greet(a, b, c) {
  console.log(`${this.name} is ${this.age} years old.`);
  console.log(`Result = ${a + b + c}`);
}

greet.apply(user1, [1, 2, 3]);
greet.apply(user2, [1, 2, 3]);
