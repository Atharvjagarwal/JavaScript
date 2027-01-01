function getUsers (Name, nextName){
    setTimeout(()=>{
        console.log(`Hello ${Name}`)
        if(nextName){
            nextName();
        }
    },2000 )
}

getUsers("Utkarsh", ()=>{
    getUsers("Sagar", ()=>{
        getUsers("Prateek", ()=>{
            getUsers("Pragy")
        })
    })
})

function getUsers(Name, nextName){
    return new Promise((resolve, reject)=>{
        console.log(`Hello ${Name}`);
        if(nextName){
            nextName()
            resolve()
        }
        else{
            reject
        }
    })
}
