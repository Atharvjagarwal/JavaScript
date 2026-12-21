let table = document.createElement("table")
document.body.appendChild(table)
table.style.border = "2px solid black"

let row1 = document.createElement("tr")
table.appendChild(row1)

let head = document.createElement("th")
head.textContent = "Employees"
head.colSpan = 4
row1.appendChild(head)

let row2 = document.createElement("tr")
table.appendChild(row2)

let col1 = document.createElement("th")
col1.textContent = "Name"
row2.appendChild(col1)

let col2 = document.createElement("th")
col2.textContent = "Age"
row2.appendChild(col2)

let col3  = document.createElement("th")
col3.textContent = "Gender"
row2.appendChild(col3)

let col4 = document.createElement("th")
col4.textContent = "Department"
row2.appendChild(col4)

let employees = [
    ["Aarav", 25, "Male", "Sales"],
    ["Priya", 29, "Female", "Marketing"],
    ["Kabir", 32, "Male", "IT"],
    ["Ananya", 27, "Female", "HR"],
    ["Rohan", 35, "Male", "Finance"]
]

employees.forEach(function (employee) {
    let row = document.createElement("tr")

    employee.forEach(function (value) {
        let cell = document.createElement("td")
        cell.textContent = value
        row.appendChild(cell)
    })

    table.appendChild(row)
})