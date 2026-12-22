/*
 * What is an Event Listener?
 * --------------------------
 * An event listener waits for an event and runs a function when that
 * event occurs. Common events include click, double click, keydown,
 * mouseover, mouseout, submit, and change.
 *
 * Syntax:
 * element.addEventListener("eventName", callbackFunction)
 *
 * The callback function contains the work that should happen when the
 * selected event occurs.
 */

// getElementById() selects an element using its id attribute.
// createElement() creates a new HTML element, but it is not added to
// the page until it is appended to an existing element.
let h1 = document.createElement("h1");
h1.style.display = "block";

// addEventListener() listens for a click on the button with id "btn".
// appendChild() adds h1 inside document.body.
// innerHTML sets the HTML content and text inside h1.
document.getElementById("btn").addEventListener("click", () => {
    document.body.appendChild(h1);
    h1.innerHTML = "<br> Ranveer Singh";
});

// querySelector() selects the first element that matches a CSS selector.
// "#btn1" means select the element whose id is btn1.
document.querySelector("#btn1").addEventListener("click", () => {
    h1.innerHTML = "Deepika!";
});

// classList provides methods for working with CSS classes.
// toggle() adds "styleContent" if it is missing and removes it if it
// is already present.
document.querySelector("#btn2").addEventListener("click", () => {
    h1.classList.toggle("styleContent");
});

// remove() removes h1 completely from the document.
document.querySelector("#btn3").addEventListener("click", () => {
    h1.remove();
});

// getElementById() selects the marquee with id "slide".
let marquee = document.getElementById("slide");

// This moves h1 from its current parent into the marquee.
// appendChild() also removes h1 from its previous parent automatically.
document.querySelector("#btn4").addEventListener("click", () => {
    marquee.appendChild(h1);
});