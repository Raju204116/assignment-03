
//Problem-01: Student Introduction Generator
function studentIntroduction(student) {

   if (
        typeof student !== "object" ||student === null ||
        !Object.hasOwn(student, "name") ||
        !Object.hasOwn(student, "age") ||
        !Object.hasOwn(student, "course")
    ) {return "Invalid";} 


  return `My name is ${student.name}. I am ${student.age} years old. I am learning ${student.course}.`;

}

//Problem-02: Active User Filter
function filterActiveUsers(users) {
    
    if(!Array.isArray(users) || users.length === 0 ){
        return "Invalid";
        
    } 

    for(let item of users){
         if(!Object.hasOwn(item,"isActive")){
            return "Invalid";
        }
    }

    let activeUsers = users.filter((item)=>{
        let {isActive} =item;
        return isActive===true;
       
    });
        
        
    return activeUsers;

}

//Problem-03: Trending Hashtag Counter
function countHashtags(caption) {
    
    if(typeof caption !== "string"){
        return "Invalid";  
    }

    let words= caption.split(" ");
   
    let hashtagCount =0;
    let longestTag ="";

    for(let item of words){
        if(item.startsWith("#")){
            hashtagCount++;
            let hashWord =item.slice(1);
            if(hashWord.length > longestTag.length){  
                longestTag =hashWord;
            }
        } 
    }
    return {hashtagCount,longestTag};
    
}

//Problem-04: Bonus Score Calculator
function bonusScore(scores) {
    
    if(!Array.isArray(scores) || scores.length===0){
        return "Invalid";
    }

    for (let item of scores) {
        if (typeof item !== "number") {
            return "Invalid";
        }
    }

    let updatedScore = scores.map((item)=>{
            return item+10;
    });
  
    let totalScore = updatedScore.reduce((accumulator,item)=>{
        return accumulator + item;
    },0);

    return totalScore;

}

//Problem-05: Debugging Challenge - AI Leaderboard Generator
function generateLeaderboard(students) {
    if (!Array.isArray(students)) {
        return "Invalid";
    }

    if (students.length === 0) {
        return "Invalid";
    }
    for (let item of students) {
        if (!Object.hasOwn(item, "name") ||
            !Object.hasOwn(item, "score")||
            typeof item.score !=="number"
        ) return "Invalid";

    }

    const qualified = students.filter((student) => {
        return student.score >= 70;
    });

    const names = qualified.map(({ name }) => {
        return name.toUpperCase();
    });

    return names.slice(0, 3);
}




