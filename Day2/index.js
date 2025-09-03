/// chec the given even or odd

let num = 10;

if (num % 2 == 0) {
  console.log("Even");
} else console.log("Odd");

//Given the avg of 3 subjects check wherether the student is pass or fail

let m1 = 45;
let m2 = 65;
let m3 = 95;

if (m1 >= 35 && m2 >= 35 && m3 >= 35) {
  console.log("Pass");
  var avg = (m1 + m2 + m3) / 3;
  if (avg >= 85) {
    console.log("First class");
  } else if (avg < 85 && avg >= 65) {
    console.log("Second class");
  } else if (avg >= 50 && avg < 65) {
    console.log("Third class");
  }
} else {
  console.log("Fail");
}

//given the seat number in a sleeper coach train . Predict the berth name of the seat

//SL, SU, L , M, U
let seat = 398;

let rem = seat % 8;

if (rem == 1) {
  console.log("SL");
} else if (rem == 2) {
  console.log("SU");
} else if (rem == 3 || rem == 6) {
  console.log("L");
} else if (rem == 4 || rem == 7) {
  console.log("M");
} else {
  console.log("U");
}

//given the number on one face of the dice print the number on the other side face;
let a = 5;

//output -->2
// console.log(7 - a);

// let day = prompt("Enter the day");
// console.log("============================");
// console.log(day);
// switch (day) {
//   case 1:
//     console.log("SUNDAY");
//     break;
//   case 2:
//     console.log("MONDAY");
//     break;
//   case 3:
//     console.log("TUESDAY");
//     break;
//   case 4:
//     console.log("WEDNESDAY");
//     break;
//   case 5:
//     console.log("THURSDAY");
//     break;
//   case 6:
//     console.log("FRIDAY");
//     break;
//   case 7:
//     console.log("SATURDAY");
//     break;
// }

// print the even natural numbers upto n value;
let n = 10;

for (let i = 1; i <= n; i++) {
  if (i % 2 == 0) {
    console.log(i);
  }
}

//print the sum of all natural numbers
var sum = 0;
for (let i = 1; i <= n; i++) {
  sum = sum + i;
}
console.log("The sum of natural number upto " + n + " is " + sum);

//print the sum of the

console.log(5 == "5");
console.log(5 === "5");
console.log(5 != "5");
console.log(5 !== "5");
