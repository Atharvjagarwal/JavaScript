/*
 * DOM (Document Object Model)
 * ---------------------------
 * The DOM converts an HTML page into a tree of selectable objects.
 * JavaScript can find elements by id, class, tag, or CSS selector,
 * and then read or modify their content and styles.
 */

// getElementById() selects an element using its id attribute.
// If an id is repeated in HTML, only the first matching element is returned.
let head = document.getElementById("head");
console.log(head);

// innerHTML changes the content inside the selected element.
head.innerHTML = "By Hira";

// getElementsByClassName() selects all elements with the given class.
// It returns an HTMLCollection, which can be accessed using an index.
let flowers = document.getElementsByClassName("flower");
flowers[0].innerHTML = "AHdb";
console.log(flowers);

// getElementsByTagName() also returns an HTMLCollection.
// Example:
// let headings = document.getElementsByTagName("h1");

// querySelector() returns the first element that matches a CSS selector.
let biskit = document.querySelector(".bis");
console.log(biskit);

// querySelectorAll() returns a NodeList of every element that matches
// the CSS selector. An index or forEach() can be used to access elements.
let biscuit = document.querySelectorAll(".choco");
console.log(biscuit);



