console.log(NaN == NaN);
console.log(Number("1"));
console.log(Number(undefined)); //NaN
console.log(Number(true)); //1
console.log(Number(false)); //0
console.log(Number(NaN)); //NaN
console.log(Number("1.234")); //1.234
console.log(Number("1.23werw")); //NaN
console.log(parseInt("1")); //1
console.log(parseInt("1.34")); //1
console.log(parseInt("1.34abc")); //1
console.log(parseInt("123abc")); //123
console.log(parseInt("abc123")); //NaN

// Converting to String

console.log(String(234)); //"234"
console.log(String(null)); //"null"
console.log(String(true)); //"true"
console.log(String(NaN)); //"NaN"
console.log(String(undefined)); //"undefined"

if (!1) {
  console.log("Hii");
}

console.log("Truthy values");

console.log(Boolean(1));
console.log(Boolean(-22));
console.log(Boolean(" "));
console.log(Boolean("A"));
console.log(Boolean({}));
console.log(Boolean([]));
console.log(Boolean(true));

console.log("Falsey values");

console.log(Boolean(0));
console.log(Boolean(false));
console.log(Boolean(undefined));
console.log(Boolean(null));
console.log(Boolean(""));
console.log(Boolean(NaN));

/* 
  typeof --> This operator is used to check the data type of a variable 
  This operator is used to check the data type of a variable.
  It will return value as a string 
  The possible outcomes are - number , string , boolean , undefined , object , function

 */

/*  number, string , boolean , undefined , object, function  */

console.log(typeof 1); // number
console.log(typeof 1 + 1);
console.log(typeof (1 + 1)); // number
console.log(typeof typeof 1);
console.log(typeof null);
console.log(typeof [2, 3, 3]);
let student = {
  name: "xyz",
  age: 23,
};
console.log(typeof student);

function sum(a, b) {
  return a + b;
}

console.log(typeof sum);
console.log(typeof Number);
console.log(typeof Number());
console.log(typeof sum(2, 3));
console.log(typeof String);
console.log(typeof String());
console.log(typeof new String());
