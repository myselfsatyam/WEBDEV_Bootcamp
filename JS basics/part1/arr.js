//1.Creating an array
let fruits = ["Apple", "Mango", "Banana"];
let numbers = []; //we can create empty arr also
//adding val to nums array
numbers.push(10); 
numbers.push(20);
numbers.push(30);

console.log(numbers);
//accessing the element
console.log(fruits[0]); //Apple
console.log(fruits[1]); //Mango
console.log(fruits[2]); //Banana

//changing the element/modifying arr
fruits[1] = "Orange";
console.log(fruits); 

//length of array
console.log(fruits.length);//3

//array with different val
let data = [
    "Rahul",
    25,
    true,
    null
];

//we can have objects in arr too
let user = [
    "Rahul",
    25,
    {
        city: "Delhi"
    }
];

/**2. Array methods
 * push():  adds an element to the end
 * pop(): removing the last element and return removed one
 * unshift(): adds at the begining.
 * shift(): removes from the begining.
 * includes(): return boolean result to find an object
 * indexof(): return index of arguement passed
 */

//3. Looping through an Array

//1. for..of array
let fruits = ["Apple", "Mango", "Banana"];

for (let fruit of fruits) {
    console.log(fruit);
}

//2. forEach()
fruits.forEach((fruit) => {
    console.log(fruit);
});


//4. map(): creates a new array by transforming every element
let number = [1, 2, 3, 4];
let doubled = numbers.map((number) => {
    return number * 2;
});

console.log(doubled);


//5. filter(): creates a new array containing only elements that satisfy a condition.

let oddNumbers = number.filter((number) => {
    return number % 2 !== 0;
});
console.log(oddNumbers);

//6. find(): returns the first element that satisfies a condition
numbers = [10, 20, 30, 40];

let result = numbers.find((number) => {
    return number > 20;
});

console.log(result);

//7. findIndex(): Similar to find(), but returns the index

let index = numbers.findIndex((number) => {
    return number > 20;
});

console.log(index);

/**8. Important methods 
 * Method	Purpose
push()	Add to end
pop()	Remove from end
shift()	Remove from beginning
unshift()	Add to beginning
includes()	Check if value exists
indexOf()	Find index
forEach()	Run function for each element
map()	Transform elements
filter()	Select elements
find()	Find first matching element
findIndex()	Find first matching index
some()	Does at least one match?
every()	Do all match?
reduce()	Reduce to one result
slice()	Copy/extract part [doesn't modify original]
splice()	Add/remove elements [modify original too]
sort()	Sort
reverse()	Reverse
join()	Convert to string
 */