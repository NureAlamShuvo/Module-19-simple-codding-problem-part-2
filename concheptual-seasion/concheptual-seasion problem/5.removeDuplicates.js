function removeDuplicates(arr){
    let withoutDupArr = [];
    for (let newArr of arr){
        if(!withoutDupArr.includes(newArr)){
            withoutDupArr.push(newArr);
        }
    }

    return withoutDupArr;
}
const numberArr = [5, 3, 5, 2, 3, 9, 2, 7];
console.log(removeDuplicates(numberArr));