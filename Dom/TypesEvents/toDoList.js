let task = document.getElementById("task")
let add = document.getElementById("add")
let list = document.getElementById("list")

let hobbies = []
let ID = 0

add.addEventListener("click", (e)=>{
    e.preventDefault()
    if(task.value !== ""){
        const taskText = task.value
        let li = document.createElement("li")
        list.appendChild(li)
        li.setAttribute("id", `${++ID}`)
        li.innerHTML = ` ${taskText} <button class="dltBtn" >Delete</button>`
        li.style.marginTop = "15px"
        hobbies.push(taskText)
        console.log(hobbies)

        li.querySelector(".dltBtn").addEventListener("click", ()=>{
            const index = hobbies.indexOf(taskText)
            if(index !== -1){
                hobbies.splice(index, 1)
            }
            li.remove()
            console.log(hobbies)
        })


    }else{
        alert("Please enter valid task")
    }
    task.value = ""
    add.disabled = true
})

task.addEventListener("input", ()=>{
    if(task.value.length >= 5){
        add.disabled = false
    }else{
        add.disabled = true
    }
})

let audio = document.getElementById("audio");
let play = document.getElementById("play");
let pause = document.getElementById("pause");
let next = document.getElementById("next");

let songs = [
    "./Fanaa(KoshalWorld.Com).mp3",
    "./Kiliye Kiliye Afrobeat Mix(KoshalWorld.Com).mp3",
    "./Paaro(KoshalWorld.Com).mp3",
    "./Sundari(KoshalWorld.Com).mp3"
];

let index = 0;

audio.src = songs[index];

play.addEventListener("click", () => {
    audio.play();
});

pause.addEventListener("click", () => {
    audio.pause();
});

next.addEventListener("click", () => {

    index++;

    if (index >= songs.length) {
        index = 0;
    }

    audio.src = songs[index];
    audio.play();

});