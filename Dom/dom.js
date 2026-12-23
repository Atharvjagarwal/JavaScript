/*
 * DOM (Document Object Model)
 * ---------------------------
 * The DOM represents the HTML document as a tree of objects.
 * JavaScript can use the document object to find HTML elements,
 * read or change their content, and update their styles.
 *
 * Common methods used here:
 * - querySelectorAll()  -> selects all matching elements
 * - getElementById()   -> selects one element by its id
 * - innerHTML          -> sets HTML content inside an element
 * - textContent        -> sets plain text inside an element
 */

// querySelectorAll() returns a NodeList containing every element
// whose class is "bike".
let bikes = document.querySelectorAll(".bike");

// Changes the style of only the first selected bike element.
bikes[0].style.color = "green";

// forEach() runs the style change for every bike element.
bikes.forEach(element => {
    element.style.color = "green";
});

// getElementById() finds the element with id="model".
let zx = document.getElementById("model");

// innerHTML replaces the element's existing content with HTML.
zx.innerHTML = "<h1>Panigale</h1>";

// textContent also replaces content, but it is treated as plain text:
// zx.textContent = "<h1>R15</h1>";

// createElement() creates a new element in memory, but it is not visible
// until appendChild() adds it to the document body.
let h1 = document.createElement("h1");
console.log(h1);
h1.innerHTML = "chocolate";

document.body.appendChild(h1);

// Finds the element with id="ice" and replaces its content.
document.getElementById("ice").innerHTML = "Ice Candy";

// Creates an image element and sets its source URL.
let image = document.createElement("img");
console.log(image);

image.src = "https://www.thespruceeats.com/thmb/FhHcgQni8lgV0griUeDJMTAszxI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/chocolate_hero1-d62e5444a8734f8d8fe91f5631d51ca5.jpg";

// Adds the image to the page and changes its displayed height.
document.body.appendChild(image);
image.style.height = "200px";

// Creates an unordered list and adds it to the document body.
let ul = document.createElement("ul");
document.body.appendChild(ul);

// Creates list items, sets their text, and appends them to the list.
let li = document.createElement("li");
li.innerHTML = "Lonavala";
ul.appendChild(li);

let li1 = document.createElement("li");
li1.innerHTML = "Ramdara";
ul.appendChild(li1);

let li2 = document.createElement("li");
li2.innerHTML = "Upper Lake";
ul.appendChild(li2);

