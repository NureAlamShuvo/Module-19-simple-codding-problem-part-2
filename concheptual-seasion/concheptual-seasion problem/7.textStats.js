function textStats(text){
    let characters = 0;
    let words = 0;
    let consonant = 0;
    let vowels = 0;

    let lowerText = text.toLowerCase();

    let wordArr = lowerText.split(' ');
    words = wordArr.length;

    let vowelList = "aeiou";

    for(let ch of lowerText){
        if(ch !==' '){
            characters++;
        }
        if(vowelList.includes(ch)){
            vowels++;
        }
        else if(ch >= "a" && ch <= "z"){
            consonant++;
        }
    }

    return {
        characters,
        words,
        vowels,
        consonant,
    }
}
const textArr = "JavaScript is fun to learn";
console.log(textStats(textArr));
