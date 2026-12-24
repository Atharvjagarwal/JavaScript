let btn = document.getElementById("btn")
let text = document.getElementById("text")

btn.addEventListener("mouseover", ()=>{
    console.log("btn hoverend !")
    text.innerHTML = "Hi I'm btn"
})

btn.addEventListener("mouseout", (event)=>{
    console.log(event)
    text.innerHTML = ""
})

let input = document.getElementById("user")
input.addEventListener("keypress", ()=>{
    input.style.backgroundColor = "red"
    input.style.color = "yellow"
})

input.addEventListener( "keyup" , ()=>{
    input.style.backgroundColor = "blue"
    input.style.color = "white"
})