// validate number
function multiply (num1, num2){
    if(typeof num1 !== "number" || typeof num2 !== "number"){
        return "Please provide a  number";
    }
    const result = num1 * num2;
    return result;
}
const result = multiply("five", "seven");
console.log(result);


// validate fullname with string 
function fullName (first, last){
    if(typeof first !== "string"){
        return "Please provide your first name with multiple latter";
    }
    else if(typeof last !== "string"){
        return "PLease provide your last name with multiple latter";
    }
    const full = first +' '+ last;
    return full;
}
const completeName = fullName("NureAlam", 9);
console.log(completeName);


// validation check with object
function getPrice (product){
    if(typeof product.price !== "object"){
        return "Please input a object";
    }
    const price = product.price;
    return price; 
}
// const productDetails = getPrice({name : "Ajazz ak 650", price : 3000, color : "white"});
const productDetails = getPrice(5); //jodi object na hoy 
console.log(productDetails);


// check validation with array(kerpa ache)
function getArr (arr){
    if(Array.isArray(arr) === false){
        return "Please provide an array";
    }
    const result = arr[2];
    return result;
}
// const arrInto = getArr([2, 3, 5]);
const arrInto = getArr(5);
console.log(arrInto);
