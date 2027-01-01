let api = "https://api.github.com/users"

async function getData() {
    let data = await fetch(api)
    console.log(data)
    let result = await data.json()
    console.log(result);
    let Table = document.getElementById("table")
    console.log(Table);
    let tr = document.createElement("tr")
    Table.appendChild(tr)
    let td = document.createElement("td")
    tr.appendChild(td)
    result.forEach(element => {
        td.innerHTML += `${element.login} <br>` 
    });
}
getData()