 //Event is something that happens in browser.

 //1.addEventListener(): used to attach an event handler to the specified element.
 // html: <button id="btn">Click Me</button>
 button.addEventListener("click",()=>{
    console.log("Button clicked!");
 })

 //a.event.target: returns the element that triggered the event.
    button.addEventListener("click",(event)=>{
        console.log(event.target);
    })

//b. example of common events: click, mouseover, mouseout, keydown, keyup, submit, change, focus, blur, load, unload, resize, scroll etc 

//1. Mouse Events:
element.addEventListener("click", () => {}); //click: triggered when the user clicks on the element
element.addEventListener("dblclick", () => {}); //dblclick: triggered when the user double-clicks on the element
element.addEventListener("mouseenter", () => {}); //mouseenter: triggered when the user moves the mouse pointer over the element
element.addEventListener("mouseleave", () => {}); //mouseleave: triggered when the user moves the mouse pointer away from the element

//2. Keyboard Events:
element.addEventListener("keydown", () => {}); //keydown: triggered when the user presses a key on the keyboard
element.addEventListener("keyup", () => {}); //keyup: triggered when the user releases a key on the keyboard
element.addEventListener("keypress", () => {}); //keypress: triggered when the user presses a key that produces a character value

//3. Input Events:
    //<input id="username" type="text">
const input = document.getElementById("username");
input.addEventListener("input", (event) => {
  console.log(event.target.value);
});


//4. Form Events:
   /**
    * <form id="loginForm">
  <input type="text">
  <button type="submit">Login</button>
</form>
    */

const form = document.getElementById("loginForm");
form.addEventListener("submit", (event) => {
  event.preventDefault();  // Prevents the default form submission behavior
  console.log("Form submitted!");
});


//2. Chnaging the DOM using event listeners:
/** <button id="btn">Change text</button>
<p id="message">Hello</p>
 */
const button = document.getElementById("btn");
const message = document.getElementById("message");
button.addEventListener("click", () => {
  message.textContent = "You clicked the button!";
});


//3. Event Bubbling : It means that when an event occurs on an element, it first runs the handlers on it, then on its parent, then all the way up on other ancestors.
//Example:
document.getElementById("parent").addEventListener("click", () => {
  console.log("Parent clicked!");
});

document.getElementById("child").addEventListener("click", (event) => {
  console.log("Child clicked!");
  event.stopPropagation(); // Stops the event from bubbling up to the parent
});

/** Event propagation: It is the process by which an event moves through the DOM tree. It can be stopped using event.stopPropagation() method.
There are 3 phases:
Capturing phase → event travels from parent → child
Target phase → event reaches the element that was clicked
Bubbling phase → event travels from child → parent
 **/


/**Event Delegation:It is a technique where you attach one event listener to a parent element instead of adding separate listeners to every child */




