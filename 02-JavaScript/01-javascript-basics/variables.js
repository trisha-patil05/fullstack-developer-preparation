// ==========================================
// VARIABLES: var, let, const
// ==========================================

// 1. var
var employeeName = "Trisha";
console.log(employeeName);

var employeeName = "Patil"; // Redeclaration allowed
console.log(employeeName);

// 2. let
let age = 20;
console.log("Age:", age);

age = 21; // Reassignment allowed
console.log("Updated Age:", age);

// 3. const
const company = "WRT Infotech";
console.log("Company:", company);

// const company = "ABC"; // Error: redeclaration not allowed
// company = "ABC"; // Error: reassignment not allowed

// 4. Block Scope
if (true) {
    let city = "Surat";
    const country = "India";

    console.log(city);
    console.log(country);
}

// console.log(city); // Error: city is not accessible outside block

// 5. Object with const
const employee = {
    name: "Trisha",
    role: "Full Stack Developer Intern"
};

employee.name = "Trisha Patil"; // Allowed

console.log(employee);

// 6. Array with const
const skills = ["HTML", "CSS", "JavaScript"];

skills.push("React");

console.log(skills);

// 7. Best Practice
const studentName = "Trisha";
let score = 85;

score = 90;

console.log(studentName);
console.log(score);
