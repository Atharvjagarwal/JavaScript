try{
    console.log(num)
}
catch (error){
    console.error("An error occured :", error.message)
}

console.log("I am making it before my bithday")

// async function getdata(){
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/posts/2')

//         // console.log(response)

//         const data =await response.json();

//         console.log(data)
//     } catch (error) {
//         console.log("Error :", error.message)
//     }
// }
// getdata();

fetch('https://jsonplaceholder.typicode.com/posts/1')
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.log("Error :", error.message))