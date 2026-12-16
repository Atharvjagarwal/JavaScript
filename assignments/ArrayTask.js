let Students = [
    {
        Name : "Atharv",
        Age : 22,
        Id : 17,
        Marks : 96,
        Course : "Java Full Stack",
        Place : "Bhopal"
    },
    {
        Name : "Ritik",
        Age : 22,
        Id : 65,
        Marks : 90,
        Course : "Testing",
        Place : "Bhusaval"
    },
    {
        Name : "Dipak",
        Age : 23,
        Id : 37,
        Marks : 91,
        Course : "Python Full Stack",
        Place : "Nashik"
    },
    {
        Name : "Utkarsh",
        Age : 23,
        Id : 12,
        Marks : 86,
        Course : "Dev Ops",
        Place : "Kolhapur"
    },
    {
        Name : "Omkar",
        Age : 24,
        Id : 13,
        Marks : 89,
        Course : "Java Full Stack",
        Place : "Delhi"
    } 
]

function trackstd (){
    Students.forEach((std)=> console.log(std))
}
trackstd()

let sameAgeStd = ()=>{
    let sameAge = Students.filter((std)=>{
    return std.Age == 22
}) 
    console.log(sameAge)
}
sameAgeStd()

function calculateAvg() {
    let total = Students.reduce((a, b) => a + b.Marks, 0);

    console.log(`Average of marks is : ${total / Students.length}`);
}

calculateAvg();