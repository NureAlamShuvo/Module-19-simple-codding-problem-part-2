function analyzeMarks(marksObj){
    let total = 0;

    let highestScore = -Infinity;
    let lowestScore = Infinity;

    let highestSubject = null;
    let lowestSubject = null;

    for (let mark in marksObj){
         let totalMark = marksObj[mark];
         total += totalMark;
    }

    const keys = Object.keys(marksObj);
    const keysLength = keys.length;
    const avgMark = total / keysLength;

    for (let myMarkSubject in marksObj){
        let currentMark = marksObj[myMarkSubject];
        if(currentMark > highestScore){
            highestScore = currentMark;
            highestSubject = myMarkSubject;
        }
        else if(currentMark < lowestScore){
            lowestScore = currentMark;
            lowestSubject = myMarkSubject;
        }
    }
    return {
        total,
        average : avgMark,
        highest : highestSubject,
        lowest : lowestSubject,
    }
}
const markObject = { math: 78, english: 65, physics: 88, bangla: 55 };
const markObjectInto = analyzeMarks(markObject);
console.log(markObjectInto);
