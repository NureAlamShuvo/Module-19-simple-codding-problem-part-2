function rickshawFare(distance){

    let baseFare = 30;

    if(typeof distance !== "number"){
        return "Invalid";
    }
    if(distance === 0 || distance < 0){
        return "Invalid";
    }
    if(distance > 2){
        baseFare = 30 + (distance - 2) * 15;
    }

    return baseFare;
}

const rickshawDistance = rickshawFare(5);
console.log(rickshawDistance);