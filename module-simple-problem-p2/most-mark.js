// find a big number using if else conditin
const habib = 90;
const nirob = 80;
if(habib < nirob){
    console.log("Nirob will get pc");
}
else{
    console.log("Habib would not get pc");
}


// most mark count with function
function mostMarkOfThree (Habib, Rakib, Nirob) {
    if(Habib > Rakib && Habib > Nirob){
        const best1 = "Habib is best student";
        return best1;
    }
    else if(Rakib > Habib && Rakib > Nirob){
        const best2 = "Rakib is best student";
        return best2;
    }
    else{
        const best3 = "Nirob is best student";
        return best3;
    }
}
const marksInto = mostMarkOfThree(70, 60, 50);
console.log(marksInto);


// find big number using Math.max method
const bigNum = Math.max(12, 30, 20, 2, 10, 50);
console.log("Big Number Is :",bigNum);
