//Object are used to store a list of values, objects are used to store related data using key-value pairs

const user = {
    name: "Rahul",
    age: 25,
    email: "rahul@example.com",
    city: "Agra"
};
//accessing properties
console.log(user.name); //or console.log(user["name"]);
console.log(user.age);

/**Adding property to object
 * const user = {
    name: "Rahul"
};

user.age = 25;
user.city = "Agra";

 * 
 */

//Object contain different data types.
/**
 * const user = {
    name: "Rahul",       // string
    age: 25,             // number
    isStudent: true,     // boolean
    skills: ["JS", "HTML"], // array
    address: {
        city: "Agra",
        pincode: 282001
    }
};
 */

/**Nested Objects
 * const user = {
    name: "Rahul",
    address: {
        city: "Agra",
        state: "UP"
    }
};
 */

/**Object containing Array
 * const user = {
    name: "Rahul",
    skills: ["JavaScript", "React", "Node"]
};
 */


/**Objects and functions
 * const user = {
    name: "Rahul",

    greet: function() {
        console.log("Hello!");
    }
};
user.greet();
 */

let obj={
    name:"Satyam",
    age:21
};

console.log(obj.name);
console.log(obj['age']);

let aa="name";
console.log(obj[aa]);




//Looping over object in JS
//1.for in loop
for(const val in obj){
    console.log(obj[val]);
}

//2.Object.Keys() : approach to get all the keys.
const keys = Object.keys(obj);
console.log(keys);

//3.Object.values() : it gives values
for (const value of Object.values(obj)) {
    console.log(value);
}

//4.Object.entries() : gives key-value pairs
console.log(Object.entries(obj));


//Copying Object (deep vs Shallow copy) [Object are refrence values]
const user1 = {
    name: "Rahul",
    age: 25,
    city:"Agra"
};

const user2 = user1; //does not create a new object, both variables point to the same object.

user2.name = "Amit";
console.log(user1.name); //prints Amit, because there is only one object

//1.Shallow copy with spread 
const user2 = {
    ...user1
}; //now there are 2 seprate objects

user2.name = "Amit";

console.log(user1.name); //Rahul
console.log(user2.name); //Amit

//2.Object.assign() : another way to make a shallow copy.
const user3 = Object.assign({}, user1);
user3.name = "Amit";

console.log(user1.name); // Rahul
console.log(user3.name); // Amit

/**
 * 	Shallow Copy	            Deep     Copy
    Outer object	            New	     New
    Nested objects              Shared	 New copies
Nested changes affect original?	Yes	     No
 */

//3.Deep Copy :  completely independent copy, including nested objects.

const user4 = structuredClone(user1);
//or const user4 = JSON.parse(JSON.stringify(user1));

user4.address.city = "Delhi";

console.log(user1.address.city); // Agra
console.log(user4.address.city); // Delhi


//4.Optional chaining : to avoid error when accessing nested properties of an object.
const user5 = {
    name: "Rahul",
    address: {
        city: "Agra"
    }
};

console.log(user5.address?.city); // Agra
console.log(user5.address?.state); // undefined, no error   







 
