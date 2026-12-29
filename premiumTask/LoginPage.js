let page = document.querySelector(".page")
let form = document.getElementById("form")
let un = document.getElementById("name")
let pw = document.getElementById("pw")
let mail = document.getElementById("email")

let usernames = []
let passwords = []
let emails = []

form.addEventListener("submit", (event) => {
    event.preventDefault()

    let username = un.value.trim()
    let password = pw.value.trim()
    let email = mail.value.trim()

    if (username === "" || password === "" || email === "") {
        alert("Please enter username ,password and email")
        return
    }else{
    usernames.push(username)
    passwords.push(password)
    emails.push(email)
    console.log("Usernames:", usernames)
    console.log("Passwords:", passwords)
    console.log("Email:", emails)
    }
})

document.getElementById("modeBtn").addEventListener("click", ()=>{
    page.classList.toggle("dark")
})