let task = document.getElementById("task")
let add = document.getElementById("add")
let list = document.getElementById("list")

add.addEventListener("click", (e)=>{
    e.preventDefault
    if(task.value !== ""){
        let li = document.createElement("li")
        list.appendChild(li)
        li.innerHTML = task.value
    }else{
        alert("Please enter valid task")
    }
    task.value = ""
})

task.addEventListener("input", ()=>{
    if(task.value.length >= 5){
        add.disabled = false
    }else{
        add.disabled = true
    }
})