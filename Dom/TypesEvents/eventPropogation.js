document.getElementById("parent").addEventListener("click", ()=>{
    console.log("parent clicked")
})

document.getElementById("child").addEventListener("click", (e)=>{
    e.preventDefault()
    console.log("child clicked")
    e.stopPropagation()
})

document.getElementById("grandChild").addEventListener("click", (e)=>{
    console.log("grandChild clicked")
    // alert("Hiii")
    e.stopPropagation()
})