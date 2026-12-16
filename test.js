console.log("Start")

setTimeout(()=>{
    console.log("Hello after 2sec")
}, 2000)

console.log("End")

function print(){
    console.log("This is print function")
}

function add(a, b,c){
    console.log("This is add function")
    print();
    return a+b+c;
}

let result = add(5,6,1);

console.log(result)
console.log(++result)
console.log(++result)
console.log(++result)

// document.getElementById("output").innerHTML = "Result : "+ result;

function user(name, callback){
    console.log("What's up "+ name)
    callback()
}

user("Riri", ()=> console.log("What's up Rocky"))

const arr = [83, 89,76, 65]

arr.sort();

arr.forEach((a)=> {
    console.log(a)
})

const Names = ["ritik", "utkarsh", "devanshi", "faizy"]

const NAMES = Names.map(s=>s.toUpperCase())
console.log(NAMES)

const filtered = Names.filter(n=>n==="ritik")

console.log(filtered)

var details = [
    {
        id: 2,
        name: "Atharv",
        number: "8770"
    },
    {
        id: 3,
        name: "Faizy",
        number: "8771"
    }
]
details.forEach(p=>console.log(p.name))

var details1 = details.map(p=>p.name.toUpperCase())

console.log(details1)

let details2 = details.filter(p=>p.id===3)
console.log(details2)

function outer(){
    let count = 0
    console.log(count)
    return function inner(){
        ++count;
        console.log(count)
    }
}

const value = outer();
value();
value();
