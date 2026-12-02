// printing messages to the console
console.log("Hello, World!");
console.warn("This is a warning message.");
console.error("This is an error message.");

// variable declaration and initialization
var n = "Sneha";
console.log(n);

var b = true;
console.log(b);

var c = "S";
c = "A";
console.log(c);

//arithmetic operations
var num1 = 10;
var num2 = 20;
console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);
console.log(num1 % num2);

//alert in js
alert("Hey this is an alert");

//confirm
var ans = confirm("Hey are you an employee??");
console.log(ans);

//promt - can take input from user
var n1 = prompt("Enter your name:");
console.log(n1);

// name is a reserved keyword in javascript
// hence, don't use name, use other non-reserved keywords for naming variables

var em = prompt("Enter your email:");
console.log("Email id is: ", em);

// Data Types in JS
// 1) Primitive - single type of data - Number, String, Boolean,undefined,null, Symbol, NaN(not a number) etc,.
// 2) Reference - Array, Object, Functions

var v1 = 10;
var v2 = 20;

console.log(v1 + v2); //30

v2 = "Hello";

console.log(v1 + v2); //10Hello
console.log(v1 - v2); //NaN - Not a Number
console.log(v1 * v2); //Nan
console.log(v1 / v2); //NaN

// conditional statements
var age = prompt("Enter your age:");
if (age < 18) {
  console.log("You are a minor and cannot vote");
} else if (age >= 18 && age < 70) {
  console.log("You are an adult and can vote");
} else {
  console.log("You are a senior citizen and can vote");
}

// loops in js
// for loop
for (var i = 1; i <= 5; i++) {
  console.log("The value of i is: ", i);
}

// while loop
var a = 0;
while (a < 5) {
  console.log(a);
  a++;
}

var f = 5;
while (f > 0) {
  console.log(f);
  f--; //updating variable - otherwise infinite loop
}

// do-while loop
var h = 0;
do {
  console.log(h);
  h++;
} while (h < 5);

//comaparision operators

// == -> checks for only values irrespective of data type
var v1 = 10;
var v2 = "10";

if (v1 == v2) {
  console.log(true); //output
} else {
  console.log(false);
}

// === -> checks for value and data type
var t1 = 10;
var t2 = "20";
if (t1 === t2) {
  console.log(true);
} else {
  console.log(false); //output
}

// other --> < , > , <= , >=, !=

// functions in JS

// parameterless
function greet() {
  console.log("Hey! have a good day");
}

greet();

// print it 5 times
for (var i = 1; i <= 5; i++) {
  console.log(greet());
}

// parameterized
function addNums(a, b) {
  console.log(a + b);
}
var ans = addNums(10, 90);
console.log(ans);

function greet(person) {
  console.log("good morning ", person);
}
greet("Sneha");

// function can return a value
function calculateSum(a, b) {
  return a + b;
}

var res = calculateSum(10, 20);
console.log(res);

//first level function
var res = function printHello() {
  console.log("Hello");
  return 20;
};
res(); //Hello // recommended
// console.log(res); //prints whole function on console // not recommended

// fat arrow function
var res = () => {
  console.log("Hello");
};
res();

// let and const in JS
// let - bahaves similar to var but it has block scope
//const - used to declare constant variables whose values cannot be changed

let x = 10;
console.log(x);

const s1 = "Sneha";
const s2 = "Earns more";

// s2 = "Earns less"; //error - cannot reassign a value to a constant variable
console.log(s1, "-", s2);

//Arrays in JS
var arr = [10, 20, 30, 40, 50];
console.log(arr);

// index starts from zero in array
console.log(arr[0]);

// arrays can hold different type of data at once
var arr1 = [10, "Sneha", false, "John", true, "Mark", "C"];
console.log(arr1);
