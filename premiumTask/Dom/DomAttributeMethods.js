// Creates an image element and sets its "src" attribute.
let image = document.createElement("img");
image.setAttribute("src", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmw0u6NNTKT-Jd-OlKQg7IRqXQnZUlF7oigP6_u7XoMB-AgEqnqq3iDCT2&s=10");

// Adds the image element to the document body.
document.body.appendChild(image);

// Sets the image height and then replaces the original image URL.
image.setAttribute("height", "300px");
image.setAttribute("src", "https://batcave.biz/uploads/characters/227.webp");

// removeAttribute() can remove an attribute completely:
// image.removeAttribute("src");

// hasAttribute() checks whether "src" exists and logs true or false.
console.log(image.hasAttribute("src"));

// Creates a heading, adds it to the page, and sets its text content.
let h1 = document.createElement("h1");
document.body.appendChild(h1);
h1.innerHTML = "Sudeep";

// style properties can also be used for direct CSS changes:
// h1.style.color = "red";
// h1.style.backgroundColor = "yellow";

// classList manages CSS classes on an element.

// Adds the "actor" class and logs the element's classes.
h1.classList.add("actor");
console.log(h1.classList);

// Removes "actor", then adds it back.
h1.classList.remove("actor");
console.log(h1.classList);
h1.classList.add("actor");

// Replaces "actor" with "star" and logs the updated classes.
h1.classList.replace("actor", "star");
console.log(h1.classList);

// Example for creating and adding a button element:
// let button = document.createElement("button");
// document.body.appendChild(button);

// Toggles the "dark" class on h1 whenever the element with id="btn" is clicked.
document.getElementById("btn").addEventListener("click", () => {
    h1.classList.toggle("dark");
});
