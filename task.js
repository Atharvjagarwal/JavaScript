let p1 = parseInt(window.prompt("Enter the price of first product"))
let p2 = parseInt(window.prompt("Enter the price of second product"))
let p3 = parseInt(window.prompt("Enter the price of third product"))
let p4 = parseInt(window.prompt("Enter the price of fourth product"))
let p5 = parseInt(window.prompt("Enter the price of fifth product"))

let total = p1+p2+p3+p4+p5


function cart(){
    console.log(total)
    if(total >= 10000){
        document.write("Congrats! you got a discount of 25%")
    }
    else{
        document.writeln("Better luck next time :(")
    }
}
cart();