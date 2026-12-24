let form = document.getElementById("form")
let user = document.getElementById("user")
let pass = document.getElementById("pass")

console.log(form)

form.addEventListener("submit", (e)=>{
    e.preventDefault()
    console.log(e)
    console.log(user.value)
    console.log(pass.value)

    let emp = {
        Name : user.value,
        Password : pass.value
    }
})