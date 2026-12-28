
// ==========================================
// ARROW FUNCTIONS
// ==========================================

// 1. Basic Arrow Function

const greet = () => {
    console.log("Hello Trisha!");
};

greet();


// 2. Arrow Function with One Parameter

const welcome = name => {
    console.log("Welcome " + name);
};

welcome("Trisha");


// 3. Arrow Function with Multiple Parameters

const add = (a, b) => {
    return a + b;
};

console.log(add(10, 20));


// 4. Implicit Return

const multiply = (a, b) => a * b;

console.log(multiply(5, 4));


// 5. Square of a Number

const square = number => number * number;

console.log(square(5));


// 6. Check Even or Odd

const checkNumber = number =>
    number % 2 === 0 ? "Even" : "Odd";

console.log(checkNumber(10));
console.log(checkNumber(7));


// 7. Return an Object

const createEmployee = (name, role) => ({
    name: name,
    role: role
});

console.log(createEmployee("Trisha", "Developer"));


// 8. Arrow Function with Array

const skills = ["HTML", "CSS", "JavaScript", "React"];

skills.forEach(skill => {
    console.log(skill);
});


// 9. Arrow Function with Calculation

const calculateSalary = (monthlySalary) =>
    monthlySalary * 12;

console.log("Annual Salary:", calculateSalary(15000));
