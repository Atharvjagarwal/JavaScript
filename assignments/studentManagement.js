let students = []

let id = document.getElementById("id")
let sname = document.getElementById("name")
let age = document.getElementById("age")
let marks = document.getElementById("marks")
let course = document.getElementById("course")
let result = document.getElementById("result")

document.getElementById("add").addEventListener("click",()=>{

    let student = {
        id: id.value,
        name: sname.value,
        age: age.value,
        marks: marks.value,
        course: course.value
    }
    students.push(student)
    console.log(students)
    id.value = ""
    sname.value = ""
    age.value = ""
    marks.value = ""
    course.value = ""
    result.innerHTML = "Student Added"
})

document.getElementById("display").addEventListener("click",()=>{
    result.innerHTML = ""
    students.forEach((ele)=>{
        result.innerHTML += `${ele.id} ${ele.name} ${ele.age} ${ele.marks} ${ele.course}<br>`
    })
})

document.getElementById("search").addEventListener("click",()=>{

    let search = students.filter((ele)=>{
        return ele.name == sname.value
    })
    console.log(search)
    result.innerHTML = ""
})

document.getElementById("update").addEventListener("click",()=>{
    students = students.map((ele)=>{
        if(ele.id == id.value){
            ele.marks = marks.value
        }
        return ele
    })
    console.log(students)
    result.innerHTML = "Update Completed"
})

document.getElementById("remove").addEventListener("click",()=>{
    students = students.filter((ele)=>{
        return ele.id != id.value
    })
    console.log(students)
    result.innerHTML = "Remove Completed"
})


document.getElementById("total").addEventListener("click",()=>{

    let total = students.reduce((a,b)=>{
        return a + b.marks
    },0)
    result.innerHTML = "Total Marks: " + total
})