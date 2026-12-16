let employee = [
    {
        Name : "Atharv Jagarwal",
        Age : 22,
        Salary : 40000,
        Department : "Development",
        Place : "Mumbai",
        Gender : "Male"
    },
    {
        Name : "Sagar Meena",
        Age : 24,
        Salary : 35000,
        Department : "Automobile",
        Place : "Bhopal",
        Gender : "Male"
    },
    {
        Name : "Devanshi Bamaliya",
        Age : 23,
        Salary : 30000,
        Department : "Testing",
        Place : "Bhopal",
        Gender : "Female"
    },
    {
        Name : "Ritik Dongre",
        Age : 21,
        Salary : 35000,
        Department : "Development",
        Place : "Mumbai",
        Gender : "Male"
    },
    {
        Name : "Pragy Gurjar",
        Age : 22,
        Salary : 400000,
        Department : "Entrepreneur",
        Place : "Indore",
        Gender : "Male"
    },
    {
        Name : "Utkarsh Powar",
        Age : 22,
        Salary : 40000,
        Department : "Development",
        Place : "Mumbai",
        Gender : "Male"
    },
    {
        Name : "Priyanshi Rajpoot",
        Age : 21,
        Salary : 30000,
        Department : "Development",
        Place : "Indore",
        Gender : "Female"
    },
    {
        Name : "Shravani",
        Age : 21,
        Salary : 40000,
        Department : "Development",
        Place : "Pune",
        Gender : "Female"
    },
    {
        Name : "Narendra Modi",
        Age : 70,
        Salary : 100000,
        Department : "Prime Minister",
        Place : "Delhi",
        Gender : "Male"
    },
    {
        Name : "Virat Kohli",
        Age : 38,
        Salary : 40000,
        Department : "Cricket",
        Place : "London",
        Gender : "Male"
    },
    {
        Name : "Vineet Richariya",
        Age : 60,
        Salary : 100000,
        Department : "HOD",
        Place : "Bhopal",
        Gender : "Male"
    }
]
console.log(employee)

let sameSal = employee.filter((emp)=> emp.Salary === 40000)
console.log(sameSal)

let seniorEmp = employee.filter((emp)=> emp.Age > 25)
console.log(seniorEmp)

let hikedSal = seniorEmp.map((emp)=> emp.Salary *= 1.25)
console.log(hikedSal)

let sameGen = employee.filter((emp)=>emp.Gender === "Male")
console.log(sameGen)

let sameDept = employee.filter((emp)=>emp.Department === "Development")
console.log(sameDept)

let updatedEmp = employee.map((emp) => {
    let experience;

    if (emp.Salary >= 100000) {
        experience = "8 YOE";
    } else if (emp.Salary >= 40000) {
        experience = "3 YOE";
    } else {
        experience = "1 YOE";
    }

    return { ...emp, Experience: experience };
});

console.log(updatedEmp);