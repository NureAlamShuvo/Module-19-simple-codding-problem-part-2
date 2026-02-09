function calculateGrade(marks){

    let totalMark = 0;
    let gradeCount = "";

    if(!Array.isArray(marks)){
        return "Invalid";
    }
    if(marks.length !== 5){
        return "Invalid";
    }
    for(let mark of marks){
        if(mark < 0 || mark > 100){
            return "Invalid";
        }
        totalMark += mark;
    }

    const averageMark = totalMark / marks.length;

    if(averageMark >= 90){
        gradeCount = "A+";
    }
    else if(averageMark >= 80){
        gradeCount = "A";
    }
    else if(averageMark >= 70){
        gradeCount = "B";
    }
    else if(averageMark >= 60){
        gradeCount = "C";
    }
    else{
        gradeCount = "F";
    }

    return {average : averageMark, grade : gradeCount,};
}

const gradeArr = calculateGrade([95, 98, 92, 96, 94]);
console.log(gradeArr);