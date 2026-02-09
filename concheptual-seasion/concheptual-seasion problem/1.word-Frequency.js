function wordFrequency(sentence){
    let words = sentence.split(' ');
    let wordCount = {};
    for(let word of words){
        let lowerCase = word.toLowerCase();
        if(wordCount.hasOwnProperty(lowerCase)){
            wordCount[lowerCase]++;
        }
        else{
            wordCount[lowerCase] = 1;
        }
    }
    return wordCount;
}
const str = "I love JS and I love coding and JS is fun";
const strInto = wordFrequency(str);
console.log(strInto);