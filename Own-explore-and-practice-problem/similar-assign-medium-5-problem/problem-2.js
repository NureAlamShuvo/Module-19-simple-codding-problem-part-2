function checkPassword(userPassword){
    if(typeof userPassword !== "string" || userPassword.trim( ).length === 0){
        return "Invalid";
    }

    let hasUpperCase = false;
    let hasLowerCase = false;
    let hasNumber = false;


    if(userPassword.length < 8){
        return "Weak"; 
    }

    for(let checkCh of userPassword){

        let convertChASCII = checkCh.charCodeAt(0);

        if(convertChASCII >= 65 && convertChASCII <= 90){
            hasUpperCase = true;
        }
        else if(convertChASCII >= 97 && convertChASCII <= 122){
            hasLowerCase = true;
        }
        else if(checkCh >= "0" && checkCh <= "9"){
            hasNumber = true;
        }
    }

    if(hasLowerCase && hasUpperCase && hasNumber){
        return "Strong";
    }
    else{
        return "Weak";
    }
}

const userPassword = checkPassword("Hello123");
console.log(userPassword);
