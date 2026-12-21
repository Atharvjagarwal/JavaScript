let form = document.createElement("form")
form.method = "post"
form.autocomplete = "on"

let heading = document.createElement("h1")
heading.textContent = "Login"
form.appendChild(heading)

let usernameLabel = document.createElement("label")
usernameLabel.htmlFor = "username"
usernameLabel.textContent = "Username: "
form.appendChild(usernameLabel)

let usernameInput = document.createElement("input")
usernameInput.type = "text"
usernameInput.id = "username"
usernameInput.name = "username"
usernameInput.autocomplete = "username"
usernameInput.required = true
form.appendChild(usernameInput)

form.appendChild(document.createElement("br"))
form.appendChild(document.createElement("br"))

let passwordLabel = document.createElement("label")
passwordLabel.htmlFor = "password"
passwordLabel.textContent = "Password: "
form.appendChild(passwordLabel)

let passwordInput = document.createElement("input")
passwordInput.type = "password"
passwordInput.id = "password"
passwordInput.name = "password"
passwordInput.autocomplete = "current-password"
passwordInput.required = true
form.appendChild(passwordInput)

form.appendChild(document.createElement("br"))
form.appendChild(document.createElement("br"))

let loginButton = document.createElement("button")
loginButton.type = "submit"
loginButton.textContent = "Login"
form.appendChild(loginButton)

document.body.appendChild(form)