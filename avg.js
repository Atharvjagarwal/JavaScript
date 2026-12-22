let nums = [8, 6, 7, 10, 9]

let reduceToAvg = nums.reduce((start, num)=> {
    return start + num;
})

let avg =reduceToAvg/nums.length;
console.log(avg)