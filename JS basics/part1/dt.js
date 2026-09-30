/**
 * Primitve:- [String,Boolean,Number,Undefined,Null,BigInt,Symbol]
 * Non-primitive:- Objects(Array and functions)
 */

//1.number
let age=45;
let price=99.9;
let temp=-10;

//2.NaN(not a number)
typeof NaN; // it gives number

//String
let name = "Rahul";
let city = 'Delhi';
let message = `Hello`;
console.log(`Hello ${name}`);

//3.Boolean
let isLoggedIn = true;
let isAdmin = false;

//4.Undefined (variable exists, but it doesn't currently have a value assigned to it)
let x;
console.log(x);
typeof x; // "undefined"


//5.Null (epresents an intentional absence of a value)
let user = null;
typeof null; //gives object [null is a primitive value, but typeof null returns "object"]

 
//6.BigInt (For very large integers)
let bigNumber = 123456789012345678901234567890n;


//7.Symbol (creates a unique value)
let id1 = Symbol("id");
let id2 = Symbol("id");

console.log(id1 === id2);//gives false



//8.Object

let user1 = {
    name: "Rahul",
    age: 25
};

console.log(user1.name); //gives Rahul
console.log(user1.age); //gives 25

//9.Array (arrays are object)
let numbers = [10, 20, 30];
typeof numbers; //object

Array.isArray(numbers); //it gives true


//10.Function (these are special objects)
function add(a, b) {
    return a + b;
}

typeof add; //it gives function


//11.Primitive vs Reference Types

let a = 10; //primitve based
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20

let usera = {  //Refrence based
    name: "Rahul"
};
let userb = user1a;
user2.name = "Amit";

console.log(user1.name);

//12.Weakly typed/coercion
let p = "10";
let y = 5;

console.log(p + y); //105 (+ also means string concatenation)
console.log(10 - "5");//5 

//13.== vs ===

console.log(5 == "5"); //loose comparison: only check value.

console.log(5 === "5"); //Strict equality: both value and datatype.

/**. 14. Truthy and Falsy
 These are falsy values: false,0,-0,"",null,undefined,NaN.
 Almost everything else is truthy.
 */















 





