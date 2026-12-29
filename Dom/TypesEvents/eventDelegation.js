let parent = document.querySelector(".parent")
console.log(parent)

parent.addEventListener("click", (event)=>{
    console.log(event)
    console.log(parent.innerText)
    console.log(event.target.value)
})