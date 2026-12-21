let image = document.createElement("img")
image.setAttribute("src", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmw0u6NNTKT-Jd-OlKQg7IRqXQnZUlF7oigP6_u7XoMB-AgEqnqq3iDCT2&s=10")

document.body.appendChild(image)
image.setAttribute("height", "300px")

image.setAttribute("src", "https://batcave.biz/uploads/characters/227.webp")

// image.removeAttribute("src")

console.log(image.hasAttribute("src"))

let h1 = document.createElement("h1")
document.body.appendChild(h1)

h1.innerHTML = "Sudeep"
// h1.style.color = "red"
// h1.style.backgroundColor = "yellow"

console.log(h1.classList)
h1.classList.add("actor")
console.log(h1.classList)