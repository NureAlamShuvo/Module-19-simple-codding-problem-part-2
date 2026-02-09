function validBDNumber(phoneNumber){

    if(typeof phoneNumber !== "string"){
        return "Invalid";
    }

    if(phoneNumber.length !== 11){
        return false;
    }
    if(!phoneNumber.startsWith("01")){
        return false;
    }
    let thirdDigit = phoneNumber[2]; 
    if(thirdDigit < "3" || thirdDigit > "9"){
        return false;
    }

    return true;
}

const myPhoneNumber = validBDNumber("02760636563");
console.log(myPhoneNumber);