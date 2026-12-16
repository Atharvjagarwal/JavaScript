// var a 
// console.log(a)
// a = "Devyani!"
// console.log(a)
// document.write(a)

// var a = "Sangram"
// console.log(a)

// let Name 
// console.log(name)
// name = "Pooja"
// console.log(name)
// document.write(name)

// let name2 = "Chandana"
// document.write(name2)
// let Name2 = "Chandana"
// document.write(Name2)

// //const
// const Name3 = "Prachi"
// console.log(Name3)

// console.log(window);

// var name = "Utkarsh"
// var place = "Pune"
// var name = "Atharv"
// console.log(name)
// console.log(window);


// let number = 11
// let height = 6.0
// let contact = 7887374593
// console.log(typeof number + typeof height + typeof contact)

// let place = "Satara"
// let Name = "Atharv"
// let sent = `be happy`
// console.log(typeof place + typeof Name + typeof sent)

// let isMArried = false
// console.log(typeof isMArried)

// let marriage
// console.log(typeof marriage)

// let ntg = null
// console.log(typeof ntg)

// let emp = {
//     Name : "Ritik",
//     Sal : "500000",
//     Place : "Bhusaval",
//     Age : Symbol(22),
//     Income : BigInt(800000000000)
// }

// let emp1 = {
//     Name : "Utkarsh",
//     Sal : 500000,
//     Place : "Pune",
//     Age : Symbol(22),
//     Income : BigInt(80000000000000)
// }

// console.log(typeof emp.Income)
// console.log(emp.Age == emp1.Age)
// console.log(emp.Sal == emp1.Sal)
// console.log(emp.Sal === emp1.Sal)

// alert("Hello! I am an alert box!!");


// console.log(window)

// var Name = "Atharv"

// {
//     console.log(Name)
//     var Name = "Utkarsh"
//     console.log(Name)
// }

// console.log(Name)
// var Name = "Pooja"
// console.log(Name)

// //Hoisting - it is a process of accessing a variable before declaration and initilization. It is possible in case of var but not in case of let and const.

// console.log(place)
// var place = "Bhopal"

// console.log(name)
// var name = "Pune"

// let msg = "Sirrrrrr ye nahi chal raha"
// console.log(msg)

// function task(){
//     console.log(msg)
//     console.log("Hello in function")
//     let msg2 = "Sir ko pata hai"
//     console.log(msg2)
// }

// task()
// console.log(msg)

// function add(name, name2){
//     console.log(name + " " + name2);
// }

// add("Ritik", "Dongre")
// add("Durga", "Neeli", "Maleshwar")
// add(23, )
// add("Om", 32)

// function nul(a, b){
//     console.log(a+b)
// }

// nul(10, 20)
// nul(39, )

let task = function(){
    console.log("Hello I am named function");
}
task()

//Arrow function
//1. the most used function in frontend
//2. it jas very less syntax
//3. introduced in ES6 consepts in 2015

let greet = () => {
    console.log(1000)
}
greet()

//setTimeout function - inbuilt
//inbuilt function which executes after sone delay
//syntax - setTimeout(callback function)

//this is without call back
//setTimeout(
// console.log("I am coming")
//)

//with callback
setTimeout(()=>{console.log("Hello I am coming")},3000)

setTimeout(function(){
    console.log("Ok come")
}, 5000)

function add(a, b, callback){
    let result = a+b;
    callback(result);

    return () => console.log(result);
}

let resultadd = add(34, 26, () => {})

resultadd();
