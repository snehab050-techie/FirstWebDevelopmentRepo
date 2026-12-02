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

// add an element to array
arr.push(60);
console.log(arr);

// last element will be removed from the arr
arr.pop();
console.log(arr);

arr.length;

// higher order functions in JS
var arr2 = [10, 20, 30, 40, 50];
// forEach - iterates through each element of the array and executes the callback function
arr2.forEach(function (element) {
  console.log("hello", element);
});

console.log("---------------");

arr2.map(function (element) {
  console.log("hello", element);
});

//filter - returns a new array with elements that pass the test implemented by the provided function
var arr3 = [10, 20, 30, 40, 50];
var filteredArr = arr3.filter(function (element) {
  return element > 30;
});

console.log(filteredArr); // [40, 50]

//reduce - applies a function against an accumulator and each element in the array (from left to right) to reduce it to a single value
var arr4 = [10, 20, 30, 40, 50];
var sum = arr4.reduce(function (accumulator, currentValue) {
  return accumulator + currentValue;
}, 0);
console.log(sum); // 150

// find - returns the value of the first element in the array that satisfies the provided testing function
var arr5 = [10, 20, 30, 40, 50];
var foundElement = arr5.find(function (element) {
  return element > 30;
});
console.log(foundElement); // 40

// some - tests whether at least one element in the array passes the test implemented by the provided function
var arr6 = [10, 20, 30, 40, 50];
var hasElementGreaterThan30 = arr6.some(function (element) {
  return element > 30;
});
console.log(hasElementGreaterThan30); // true

// every - tests whether all elements in the array pass the test implemented by the provided function
var arr7 = [10, 20, 30, 40, 50];
var allElementsGreaterThan5 = arr7.every(function (element) {
  return element > 5;
});
console.log(allElementsGreaterThan5); // true

// sort - sorts the elements of an array in place and returns the sorted array
var arr8 = [50, 20, 40, 10, 30];
arr8.sort(function (a, b) {
  return a - b; // ascending order
});
console.log(arr8); // [10, 20, 30, 40, 50]

// reverse - reverses the order of the elements in an array in place
var arr9 = [10, 20, 30, 40, 50];
arr9.reverse();
console.log(arr9); // [50, 40, 30, 20, 10]

// splice - changes the contents of an array by removing or replacing existing elements and/or adding new elements in place
var arr10 = [10, 20, 30, 40, 50];
arr10.splice(2, 1);
console.log(arr10); // [10, 20, 40, 50] - removed 30

// slice - returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included) where start and end represent the index of items in that array
var arr11 = [10, 20, 30, 40, 50];
var slicedArr = arr11.slice(1, 4);
console.log(slicedArr); // [20, 30, 40]

// concat - used to merge two or more arrays. This method does not change the existing arrays, but instead returns a new array
var arr12 = [10, 20, 30];
var arr13 = [40, 50, 60];
var mergedArr = arr12.concat(arr13);
console.log(mergedArr); // [10, 20, 30, 40, 50, 60]

// join - joins all elements of an array into a string and returns this string
var arr14 = [10, 20, 30, 40, 50];
var joinedString = arr14.join("-");
console.log(joinedString); // "10-20-30-40-50"

// indexOf - returns the first index at which a given element can be found in the array, or -1 if it is not present
var arr15 = [10, 20, 30, 40, 50];
var index = arr15.indexOf(30);
console.log(index); // 2

// lastIndexOf - returns the last index at which a given element can be found in the array, or -1 if it is not present
var arr16 = [10, 20, 30, 40, 50, 30];
var lastIndex = arr16.lastIndexOf(30);
console.log(lastIndex); // 5

// includes - determines whether an array includes a certain value among its entries, returning true or false as appropriate
var arr17 = [10, 20, 30, 40, 50];
var includesValue = arr17.includes(30);
console.log(includesValue); // true

// findIndex - returns the index of the first element in the array that satisfies the provided testing function. Otherwise, it returns -1, indicating that no element passed the test
var arr18 = [10, 20, 30, 40, 50];
var foundIndex = arr18.findIndex(function (element) {
  return element > 30;
});
console.log(foundIndex); // 3

// fill - changes all elements in an array to a static value, from a start index (default 0) to an end index (default array.length). It returns the modified array
var arr19 = [10, 20, 30, 40, 50];
arr19.fill(0, 1, 4);
console.log(arr19); // [10, 0, 0, 0, 50]

// flat - creates a new array with all sub-array elements concatenated into it recursively up to the specified depth
var arr20 = [10, 20, [30, 40], [50, [60, 70]]];
var flatArr = arr20.flat(2);
console.log(flatArr); // [10, 20, 30, 40, 50, 60, 70]

// flatMap - first maps each element using a mapping function, then flattens the result into a new array. It is identical to a map followed by a flat of depth 1
var arr21 = [10, 20, 30];
var flatMappedArr = arr21.flatMap(function (element) {
  return [element * 2];
});
console.log(flatMappedArr); // [20, 40, 60]

// Array.from - creates a new, shallow-copied Array instance from an array-like or iterable object
var str = "Hello";
var arr22 = Array.from(str);
console.log(arr22); // ['H', 'e', 'l', 'l', 'o']

// Array.isArray - determines whether the passed value is an Array
var arr23 = [10, 20, 30];
var isArray = Array.isArray(arr23);
console.log(isArray); // true

// Array.of - creates a new Array instance with a variable number of arguments, regardless of number or type of the arguments
var arr24 = Array.of(10, 20, 30);
console.log(arr24); // [10, 20, 30]

// Array.prototype - allows you to add new methods to all array instances
Array.prototype.customMethod = function () {
  console.log("This is a custom method for arrays");
};

// Now all array instances will have the customMethod
var arr25 = [10, 20, 30];
arr25.customMethod(); // This is a custom method for arrays

// Objects in JS

var obj1 = {
  naam: "Sneha",
  age: 10,
  isEmployee: true,
};

console.log(obj1);

console.log(obj1.naam);

var phone1 = {
  model: "Samsung",
  color: "Blue",
  price: 80000,
};

console.log(phone1);
console.log(phone1.model, " - ", phone1.price);

var phone2 = {
  model: "iPhone",
  color: "White",
  price: "70000",
};

console.log(phone2);
console.log(phone2.model, " - ", phone2.price);

var n8 = {
  per: "Mark",
  age: 45,
  greet: function () {
    console.log("Hello Good morning");
  },
};

console.log(n8.greet());

// Array of objects in JS

var arrOfObjs = [
  { userName: "Mark", age: 67 },
  { userName: "Alis", age: 73 },
  { userName: "Lilly", age: 29 },
];

console.log(arrOfObjs);

console.log(arrOfObjs[1]);

console.log(arrOfObjs[2].userName);

// DOM - Document Object Model

// 4 pillars of DOM

// 1. Selection of an Element
// 2. Changing HTML
// 3. Changing CSS
// 4. Event Listener

// 1. Selection of an Element
var a = document.querySelector("h1");
console.log(a);

//2.Changing HTML
a.innerHTML = "Changed";

//3. Changing CSS
a.style.color = "greenyellow";
a.style.backgroundColor = "royalblue";

// 4. Event Listener
a.addEventListener("click", function () {
  console.log("Hello event");
});

a.addEventListener("click", function () {
  a.innerHTML = "Rock";
  a.style.color = "crimson";
});

a.addEventListener("mouseenter", function () {
  a.innerHTML = "Heyyyyy";
  a.style.color = "yellow";
});

a.addEventListener("dblclick", function () {
  a.innerHTML = "dblclick";
  a.style.color = "pink";
});
