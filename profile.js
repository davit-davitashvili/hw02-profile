//project.js - my profile card

//მუდმივი ცვლადები
const firstName = "Davit";
const city = "Tbilisi";
const isStudent = true;

//ცვალებადი ცვლადები
let age = 42;
let sessionsDone = 1;

//ცვლადის განახლება
sessionsDone = sessionsDone + 1;

console.log(`Hi, my name is ${firstName}. I am ${age} years old and I live in ${city}.`);
console.log(`Student status: ${isStudent}. Currently I have completed ${sessionsDone} sessions.\n`);

//სამი ცვლადის ტიპის შეამოწმება
console.log(typeof firstName);  // string
console.log(typeof age);        // number
console.log(typeof isStudent);  // boolean