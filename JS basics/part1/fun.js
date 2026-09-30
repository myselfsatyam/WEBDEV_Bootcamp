//function is a reusable block of code that performs a specific task.

//function declaration
function greet(name) { //name is parameter
    console.log("Hello!"+name); 
}

//function call
greet("Rahul") //Rahul is arguement

/**
 * console.log : print something
 * return : returns a value to the caller
 */


//function expression
const add=function(a,b){
    return a+b;
}

//Arrow function
const product=(a,b)=>{
    return a*b;
}

const square=(x)=> x*x;


/*first class functions:can treat a function just like any other value (such as a number, string, or object)
You can:
Store a function in a variable
Pass a function as an argument
Return a function from another function
Store functions in arrays or objects
*/

//1.Store a function in variable
const greet = function () {
  console.log("Hello!");
};

greet();


//2.Pass a function as an arguement
function greet(name) {
  console.log("Hello " + name);
}

function processUser(callback) {
  callback("John");
}

processUser(greet);

//3.Return a function
function multiplyBy(x) {
  return function (y) {
    return x * y;
  };
}

const multiplyBy2 = multiplyBy(2);
console.log(multiplyBy2(5)); // 10

//4.Store a function in arrays
const operations = [
  function (a, b) {
    return a + b;
  },
  function (a, b) {
    return a - b;
  }
];
console.log(operations[0](10, 5)); // 15
console.log(operations[1](10, 5)); // 5

//5.Store function in object
const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b
};

console.log(calculator.add(10, 5)); // 15


//Callback Functions : A function passed to another function is commonly called a callback.

function greet(name) {
    console.log("Hello " + name);
}

function processUser(callback) {
    callback("Rahul");
}
processUser(greet);

//Higher Order function:function that takes another function as an argument or returns a function
function calculate(a, b, operation) {
    return operation(a, b);
}
function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}
console.log(calculate(10, 20, add));
console.log(calculate(10, 20, multiply));


//Function declaration hoisting
greet(); //Function declarations are hoisted so they can be called before their declaration in the same scope.

function greet() {
    console.log("Hello");
}

//Note: Function expression are not hoisted
/**
 * greet();

const greet = function() {
    console.log("Hello");
};
this gives error
 */




