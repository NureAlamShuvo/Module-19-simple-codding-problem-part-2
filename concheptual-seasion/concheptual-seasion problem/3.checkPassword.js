function checkPassword(password){

    let length = password.length;

    let hasNumber = false;

    let hasUperCase = false;

    let hasSpace = password.includes(" ");

    let reasons = [];

    for(let i = 0; i < length; i++){
        let latter = password[i];

        if(latter >= "0" && latter <= "9"){
            hasNumber = true;
        }
        else if(latter >= "A" && latter <= "Z"){
            hasUperCase = true;
        }
    }

    if(hasSpace === true){
        reasons.push("Space Found!!");
    }
    if(!hasNumber){
        reasons.push("Missing Number!!");
    }
    if(!hasUperCase){
        reasons.push("Missing UperCase!!")
    }
    let isValid = reasons.length === 0;

    return {
        valid : isValid,
        reasons,
    }
}

const passArr = checkPassword("Nurealamshuvo12");
console.log(passArr);

const passArr2 = checkPassword("nurealamshuvo");
console.log(passArr2);