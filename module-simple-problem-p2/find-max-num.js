function maxNumOfArr(numbers){
    let maxNum = numbers[0];
    for(let num of numbers){
        if(num > maxNum){
            maxNum = num;
        }
    }
    return maxNum;
}
const numbersArr = [30, 40, 42, 50, 47, 33, 49, 60];
const maxInto = maxNumOfArr(numbersArr);
console.log(maxInto);