/* 
Problem 1 — Student Introduction Generator
Function Name Must be: studentIntroduction 

একটি Online Learning Platform নতুন Student Registration-এর পরে একটি Introduction Message তৈরি করতে চায়।

Input
Function একটি Object গ্রহণ করবে।
Example:
{
  name: "Rafi",
  age: 18,
  course: "JavaScript"
}


Output
Template Literal ব্যবহার করে Return করবে—

Example:
My name is Rafi. I am 18 years old. I am learning JavaScript.


Challenge
Return "Invalid"
যদি Input Object না হয়
অথবা name, age অথবা course property না থাকে

Starter Code:
function studentIntroduction(student) {
  // Write your code here
}


Sample Test Cases:
          Input                                                        Output
{name:"Rafi",age:18,course:"JavaScript"}        My name is Rafi. I am 18 years old. I am learning JavaScript.
            {}                                                         Invalid
        "student"                                                      Invalid



*/

function studentIntroduction(student) {

   if (
        typeof student !== "object" || student === null ||
        !Object.hasOwn(student, "name") ||
        !Object.hasOwn(student, "age") ||
        !Object.hasOwn(student, "course")
      ) return "Invalid";


  return `My name is ${student.name}. I am ${student.age} years old. I am learning ${student.course}.`;

}

console.log(studentIntroduction({ name: "Rafi", age: 18, course: "JavaScript" }));
console.log(studentIntroduction("student"));
console.log(studentIntroduction({ name: "Rafi", age: 18 }));

