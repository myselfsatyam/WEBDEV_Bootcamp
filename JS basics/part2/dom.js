//DOM: Document object Model, it represents the HTML document as a tree structure where each node is an object representing a part of the document.

//1. Selecting elements from the DOM

//a. getElementById()
const heading = document.getElementById("heading");
console.log(heading);

//b. getElementsByClassName()
const items = document.getElementsByClassName("item");
console.log(items);

//c. getElementsByTagName()
const paragraphs = document.getElementsByTagName("p");
console.log(paragraphs);

//d. querySelector() : returns the first matching element
const firstItem = document.querySelector(".item");
console.log(firstItem);

//e. querySelectorAll() : returns all matching elements as a NodeList
const allItems = document.querySelectorAll(".item");
console.log(allItems);

//2. Changing content and attributes

//a. Changing text content
heading.textContent = "New Heading";

//b. Changing HTML content
const container = document.querySelector(".container");
container.innerHTML = "<p>New paragraph</p>";

//c. Changing attributes
const link = document.querySelector("a");
link.setAttribute("href", "https://www.example.com");
link.textContent = "Example Website";

//textContent vs innerHTML
//textContent: gets or sets the text content of an element, ignoring any HTML tags.
//innerHTML: gets or sets the HTML content of an element, including any HTML tags.

//3. Adding and removing classes

//a. Adding a class
heading.classList.add("highlight");

//b. Removing a class
heading.classList.remove("highlight");

//c. Toggling a class: 
heading.classList.toggle("highlight");

//4. Attribute manipulation
//a. Getting an attribute(getAttribute())
const linkHref = link.getAttribute("href");
console.log(linkHref);

//b. Setting an attribute(setAttribute())
link.setAttribute("target", "_blank");

//c. Removing an attribute(removeAttribute())
link.removeAttribute("target");

//5. Creating and appending elements
//a. Creating a new element
const newDiv = document.createElement("div");
newDiv.textContent = "I am a new div";

//b. Appending the new element to the DOM
container.appendChild(newDiv);

//6.Dynamic DOM 
//create element , then append/prepend it to the DOM
h1.textContent="I am a new h1";
document.body.appendChild(h1);