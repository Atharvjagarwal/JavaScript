const display = document.getElementById('count')
const increase = document.querySelector('.counter-inc');
const decrease = document.querySelector('.count-dec');
const reset = document.querySelector('.count-reset');




let count = 0;

// function update(val){

//     count += val;
//     display.textContent = count;

// }

increase.addEventListener('click', ()=> {
    count++;
    display.textContent = count;
});
decrease.addEventListener('click', ()=> {
    if(count > 0){
        count--;
        display.textContent = count;
    }
});
reset.addEventListener('click', ()=>{
    count = 0;
    display.textContent = count;
})