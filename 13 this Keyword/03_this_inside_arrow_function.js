// ==============================================
//   Example 1: Arrow Function Inside an Object
// ==============================================

const user1 = {
  name: "Hussain",

  showName: () => {
    console.log(this.name);
  },
};

user1.showName(); // TypeError: Cannot read properties of undefined (reading 'name')

// =======================================================
//   Example 3: Arrow Function Inside a Regular Function
// =======================================================

const user2 = {
  name: "Hussain",

  showName: function () {
    const arrow = () => {
      console.log(this.name);
    };

    arrow();
  },
};

user2.showName();

// ====================================================================
//   Why call(), apply() & bind() Cannot Override Arrow Function this
// ====================================================================

const user3 = {
  name: "Ali",
};

const user4 = {
  name: "Hussain",
};

const showName = () => {
  console.log(this.name);
};

showName.call(user3);
showName.apply(user4);

const newFunction = showName.bind(user3);
newFunction();
