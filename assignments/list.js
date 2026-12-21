let list = document.createElement("ol")
document.body.appendChild(list)

let li1 = document.createElement("li")
li1.innerHTML = "Bhopal"
list.appendChild(li1)

let li2 = document.createElement("li")
li2.innerHTML = "Indore"
list.appendChild(li2)

let li3 = document.createElement("li")
li3.innerHTML = "Pune"
list.appendChild(li3)

let li4 = document.createElement("li")
li4.innerHTML = "Mumbai"
list.appendChild(li4)

let ulList = document.createElement("ul")
document.body.appendChild(ulList)

let ul1 = document.createElement("li")
ul1.innerHTML = "Jalebi"
ulList.appendChild(ul1)

let ul2 = document.createElement("li")
ul2.innerHTML = "Milk Cake"
ulList.appendChild(ul2)

let ul3 = document.createElement("li")
ul3.innerHTML = "Ghewar"
ulList.appendChild(ul3)

let ul4 = document.createElement("li")
ul4.innerHTML = "Petha"
ulList.appendChild(ul4)

let descriptionList = document.createElement("dl")
document.body.appendChild(descriptionList)

let descriptions = [
    ["HTML", "Structure of a web page"],
    ["CSS", "Styling and layout"],
    ["JavaScript", "Interactive behavior"],
    ["DOM", "Document object model"]
]

descriptions.forEach(function (item) {
    let term = document.createElement("dt")
    term.textContent = item[0]

    let detail = document.createElement("dd")
    detail.textContent = item[1]

    descriptionList.appendChild(term)
    descriptionList.appendChild(detail)
})

let nestedList = document.createElement("ul")
document.body.appendChild(nestedList)

let nestedItems = ["Beverages", "Food", "Desserts", "Snacks"]

nestedItems.forEach(function (item) {
    let listItem = document.createElement("li")
    listItem.textContent = item

    let childList = document.createElement("ul")
    let childItem = document.createElement("li")
    childItem.textContent = item + " item"
    childList.appendChild(childItem)
    listItem.appendChild(childList)

    nestedList.appendChild(listItem)
})

