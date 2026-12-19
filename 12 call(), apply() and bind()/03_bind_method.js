// ==============
//   Example 01
// ==============

const user = {
  name: "Hussain",
  age: 21,
  greet: function (n1, n2, n3) {
    console.log(`name = ${this.name} and age = ${this.age}`);
    console.log(`Sum is = ${n1 + n2 + n3}`);
  },
};

const newUser = {
  name: "Zaryab",
  age: 20,
};

const my_func = user.greet.bind(user);
const my_new_func = user.greet.bind(newUser);

my_func(100, 200, 300);
my_new_func(1, 2, 3);

// ❌ Logical Error
// const func = my_func.bind(newUser);
// func(10, 20, 30);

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

function greet_func(n1, n2) {
  console.log(`${this.name} is ${this.age} years old.`);
  console.log(`Result = ${n1 + n2}`);
}

const func1 = greet_func.bind(user1, 10);
const func2 = greet_func.bind(user2, 1, 2);

func1(20);
func2();
