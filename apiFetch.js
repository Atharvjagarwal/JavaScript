let api = "https://api.github.com/users"

console.log(api)
function getData(){
    console.log(fetch(api))
    let data = fetch(api)
    .then((result)=>{
        console.log(result)
    })
    .catch((result)=>{
        console.log(result)
    })
    .finally(()=>{
        console.log("I will come");
        
    })
    
}
getData()