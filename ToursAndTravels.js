document.writeln("<h1>Welcome To Atharv Tours And Travels</h1><br>")
alert("Welcome To Atharv Tours And Travels\n")

const destination = window.prompt("Please mention your destination:");
const distance = parseInt(window.prompt("Enter distance:"));

const travelMode = parseInt(window.prompt(
    "Select your travel mode:\n1. Bike\n2. Auto\n3. Car\n4. Bus"
));

if(travelMode == 1){
    const speed = 40;
    const rateParKm = 8;
    const TotalFair = distance*rateParKm;
    document.writeln(`So you are travelling to ${destination} by Bike<br>`)
    document.writeln(`Congratulation! Bike Booked <br>Your Total Fair is Rs.${TotalFair}<br>`)
    document.writeln("Your Reaching time is Approx : " + parseInt(distance/speed) + "Hr")
}
else if(travelMode == 2){
    const totalPerson = parseInt(window.prompt("Enter Number of Passengers(Max 3) :"))
    const speed = 40;
    const rateParKm = 12;
    const TotalFair = distance*rateParKm*totalPerson;
    document.writeln(`So you are travelling to ${destination} by Auto<br>`)
    document.writeln(`Congratulation! Auto Booked <br>Your Total Fair is Rs.${TotalFair}<br>`)
    document.writeln("Your Reaching time is Approx : " + parseInt(distance/speed) + "Hr")
    
}
else if(travelMode == 3){
    const carMode = parseInt(window.prompt(
        "Select your Car mode:\n1. 2Seater\n2. 4Seater"
    ));
    if(carMode == 1){
        const rateParKm = 20;
        const speed = 60;
        const TotalFair = distance*rateParKm;
        document.writeln(`So you are travelling to ${destination} by Car<br>`)
        document.writeln(`Congratulation! Car Booked <br>Your Total Fair is Rs.${TotalFair}<br>`)
        document.writeln("Your Reaching time is Approx : " + parseInt(distance/speed) + "Hr")
    }
    else if(carMode == 2){
        const totalPerson = parseInt(window.prompt("Enter Number of Passengers(Max 4) :"))
        const speed = 60;
        const rateParKm = 17;
        const TotalFair = distance*rateParKm*totalPerson;
        document.writeln(`So you are travelling to ${destination} by Car<br>`)
        document.writeln(`Congratulation! Car Booked <br>Your Total Fair is Rs.${TotalFair}<br>`)
        document.writeln("Your Reaching time is Approx : " + parseInt(distance/speed) + "Hr")
    }else{
        document.writeln("Invalid Car mode selected.");
    }
}    
else if(travelMode == 4){
    const busMode = parseInt(window.prompt(
        "Select your Bus mode:\n1. Non-AC\n2. AC\n3. AC with Music\n4. AC with Music and Food"
    ));
    if(busMode == 1){
        const totalPerson = parseInt(window.prompt("Enter Number of Passengers(Max 20) :"))
        const speed = 80;
        const rateParKm = 13;
        const TotalFair = distance*rateParKm*totalPerson;
        document.writeln(`So you are travelling to ${destination} by Non-AC Bus<br>`)
        document.writeln(`Congratulation! Bus Booked <br>Your Total Fair is Rs.${TotalFair}<br>`)
        document.writeln("Your Reaching time is Approx : " + parseInt(distance/speed) + "Hr")
    }
    else if(busMode == 2){
        const totalPerson = parseInt(window.prompt("Enter Number of Passengers(Max 20) :"))
        const speed = 85;
        const rateParKm = 15;
        const TotalFair = distance*rateParKm*totalPerson;
        document.writeln(`So you are travelling to ${destination} by AC Bus<br>`)
        document.writeln(`Congratulation! Bus Booked <br>Your Total Fair is Rs.${TotalFair}<br>`)
        document.writeln("Your Reaching time is Approx : " + parseInt(distance/speed) + "Hr")
    }
    else if(busMode == 3){
        const totalPerson = parseInt(window.prompt("Enter Number of Passengers(Max 20) :"))
        const speed = 85;
        const rateParKm = 17;
        const TotalFair = distance*rateParKm*totalPerson;
        document.writeln(`So you are travelling to ${destination} by AC with Music Bus<br>`)
        document.writeln(`Congratulation! Bus Booked <br>Your Total Fair is Rs.${TotalFair}<br>`)
        document.writeln("Your Reaching time is Approx : " + parseInt(distance/speed) + "Hr")
    }
    else if(busMode == 4){
        const totalPerson = parseInt(window.prompt("Enter Number of Passengers(Max 20) :"))
        const speed = 90;
        const rateParKm = 20;
        const TotalFair = distance*rateParKm*totalPerson;
        document.writeln(`So you are travelling to ${destination} by AC with Music and Food Bus<br>`)
        document.writeln(`Congratulation! Bus Booked <br>Your Total Fair is Rs.${TotalFair}<br>`)
        document.writeln("Your Reaching time is Approx : " + parseInt(distance/speed) + "Hr")
    }else{
        document.writeln("Invalid Bus mode selected.");
    }
}else{
    document.writeln("Invalid travel mode selected.");
}