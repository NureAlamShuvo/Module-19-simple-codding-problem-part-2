function smallOfNumArr (numbers){
    let smallNum = numbers[0];
    for (let num of numbers){
        if(num < smallNum){
            smallNum = num;
        }
    }
    return smallNum;
}
const numArr = [10, 20, 9, 21, 11, 12, 15, 14 ,15];
const arrInto = smallOfNumArr(numArr);
console.log(arrInto);