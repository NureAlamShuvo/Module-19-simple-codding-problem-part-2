// calculation numbers
function add (num1, num2){
    const jog = num1 + num2;
    return jog;
}

function subtraction (num1, num2){
    const biyog = num1 - num2;
    return biyog;
}

function multiplication (num1, num2){
    const gun = num1 * num2;
    return gun;
}

function divided (num1, num2){
    const vag = num1 / num2;
    return vag;
}

function calculator (a, b, operation){
    if(operation === "add"){
        const result = add(a, b);
        return result;
    }
    else if(operation === "subtraction"){
        const result = subtraction(a, b);
        return result;
    }
    else if(operation === "multiplication"){
        const result = multiplication(a,b);
        return result;
    }
    else if(operation === "divided"){
        const result = divided(a,b);
        return result;
    }
    else{
        return "Please only declare 'add', 'subtraction', 'multiply', 'division'";
    }
}
const result = calculator(10, 5, "subtraction");
console.log(result);
