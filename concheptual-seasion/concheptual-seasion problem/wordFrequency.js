function wordFrequency(sentence){
    let words = sentence.split(" ");
    let countWord = {};
    for(let word of words){
        let lowerCase = word.toLowerCase();
        if (countWord.hasOwnProperty(lowerCase)){
        countWord[lowerCase]++;
    }
    else {
        countWord[lowerCase] = 1;
    }
    }
    return countWord;
}
const wordArr = "I love JS and I love coding and JS is fun";
const arrInto = wordFrequency(wordArr);
console.log(arrInto);