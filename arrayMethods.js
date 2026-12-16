// let fruits = ["Apple", "Banana", "Mango" ,"Dragon Fruit"]
// console.log(fruits.sort())
// //sort - it sorts the array elements in Alphabetical order

// let Movies = ["Ramayan", "KGF",4, "Avengers", 1]
// console.log(Movies.sort())

// let nums = [100, 85, 78 ,65]
// console.log(nums.sort())// Doesn't work with numbers properly

// let Color = ["Red", "Black", "White", 49]
// console.log(Color.includes("Black"))
// console.log(Color.includes(49))
// // include - it checks wether array element is present or not

// let Gstds = ["Amisha", "Shravani", 'Uditi']

// let Bstds = ["Atharv", "Om", "Durga"]
// //concat - it merges two or more arrays
// console.log(Gstds.concat(Bstds))

// let Bstds2 = ["Ritik", "Sagar", 'Prateek'] 

// let Studs = Gstds.concat(Bstds, Bstds2)
// console.log(Studs)

// //filter - it is an array iteration method
// let aNames = Studs.filter(ele=>ele.startsWith("A"))
// console.log(aNames)

// Studs.filter(ele=> console.log(ele))

// let numbers = [10, 20, 89, 65]

// let evenNumbers = numbers.filter(n=> {
//     return n%2==0})
// console.log(evenNumbers)

// let even2 = numbers.map((ele, index)=>{ 
//     console.log(index);
//     ele % 2 == 0
// })

// console.log(even2)

// let ages = [25, 26, 34, 28, 31]
// console.log(ages);

// let newAges = ages.map((a,index)=> a+5)
// console.log(newAges)

// let extraAge = ages.filter(ele=> ele>25)
// console.log(extraAge)

// let newAges2 = extraAge.map(a => a+25)
// console.log(newAges2)

// let employees = [
//     {
//         Name : "Ritik",
//         Place : "Bhusaval",
//         Salary : 40000
//     },
//     {
//         Name : "Dipak",
//         Place : "Nasik",
//         Salary : 40000
//     },
//     {
//         Name : "Durga",
//         Place : "Itarsi",
//         Salary : 35000
//     },
//     {
//         Name : "Pragy",
//         Place : "Itarsi",
//         Salary : 350000
//     }
// ]

// console.log(employees)

// let sameSalEmp = employees.filter((emp)=> emp.Salary == 40000)
// console.log(sameSalEmp)

// let sameCityEmp = employees.filter((emp)=> emp.Place == "Itarsi")
// console.log(sameCityEmp)

// reduce() - it is array iteration method which is used to reduce the array elements in single value

let Numbers = [10, 20, 30, 40, 50]

let newNums = Numbers.reduce((a,b)=> a-b)
console.log(newNums)

let newNums2 = Numbers.reduceRight((a,b)=> a-b)
console.log(newNums2)

let numbers = [10, 23, 20, 33, 26, 34, 27, 11]
numbers.forEach((num)=>{
    if(num % 2 == 0){
        console.log(num)
    }
})

let Names = ["Atharv", "Utkarsh", "Ritik", "Devanshi", "Dipak"]

Names.forEach((ele)=>{
    if(ele.length == 5){
        console.log(ele)
    }
})

let ages = [21, 25, 24, 30, 45, 20]

console.log(ages)

console.log(ages.some((ele)=> ele > 24))

console.log(ages.every((ele)=> ele > 24))