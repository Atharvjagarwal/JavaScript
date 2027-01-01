let prom = new Promise((resolve, reject)=>{
    let isActive = true;

    if(isActive){
        resolve("very active")
    }
    else{
        reject("Not active")
    }
})

prom.then(()=>{
    console.log("In then method")
})
.catch(()=>{
    console.log("In catch method")
})
.finally(()=>{
    console.log("I am finally")
})