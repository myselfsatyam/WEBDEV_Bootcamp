/**. Control Flow│
├── Conditional
│   ├── if
│   ├── else
│   ├── else if
│   └── switch
│
├── Loops
│   ├── for
│   ├── while
│   ├── do...while
│   ├── for...of
│   └── for...in
│
└── Jump statements
    ├── break
    ├── continue
    └── return
 **/


//if
let age=10;
if(age>=18){
    console.log("You are an adult");
}    

//if-else
let ag = 16;

if (ag >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}


//else if
let marks = 75;

if (marks >= 90) {
    console.log("A+");
} else if (marks >= 80) {
    console.log("A");
} else if (marks >= 70) {
    console.log("B");
} else if (marks >= 60) {
    console.log("C");
} else {
    console.log("Fail");
}


//condition using expression
let a = 20;
let hasID = true;

if (a >= 18 && hasID) {
    console.log("Allowed");
}


//Switch
let day = "Monday";

switch (day) {
    case "Monday":
        console.log("Start of week");
        break;

    case "Friday":
        console.log("Almost weekend");
        break;

    case "Sunday":
        console.log("Weekend");
        break;

    default:
        console.log("Normal day");
}
//Without break, JavaScript continues executing subsequent cases.

//loops

//a. for loops
for (let i = 0; i < 5; i++) {
    console.log("Hello");
}

//b. while loop
let i = 0;
while (i < 5) {
    console.log(i);
    i++;
}

//c. do while loop
let j = 10;

do {
    console.log(j);
    j++;
} while (j < 5);


//d.for of loop [ arrays and other iterable values]
let fruits = ["apple", "banana", "mango"];

for (let fruit of fruits) {
    console.log(fruit);
}

//e. for in loop [iterate over an object's keys]
let u = {
    name: "Rahul",
    age: 25,
    city: "Delhi"
};

for (let key in u) {
    console.log(key);
}

//break:STOP THE ENTIRE LOOP
//continue:SKIP CURRENT ITERATION