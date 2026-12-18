function outer() {
  let msg = "Hye dude!";

  function inner() {
    console.log(msg);
  }

  return inner;
}

const func = outer();
func();
