const calculator = {
  value: 0,

  add: function (num) {
    this.value += num;
    return this;
  },

  subtract: function (num) {
    this.value -= num;
    return this;
  },

  multiply: function (num) {
    this.value *= num;
    return this;
  },

  show: function () {
    console.log(this.value);
    return this;
  },
};

calculator.add(10).subtract(2).multiply(3).show();
