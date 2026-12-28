
// ==========================================
// PARAMETERS AND ARGUMENTS
// ==========================================

// 1. Single Parameter

function greet(name) {
    console.log("Hello " + name);
}

greet("Trisha");
greet("Rahul");


// 2. Multiple Parameters

function add(a, b) {
    console.log("Addition:", a + b);
}

add(10, 20);
add(50, 30);


// 3. Employee Information

function employee(name, role, salary) {
    console.log("Employee Name:", name);
    console.log("Role:", role);
    console.log("Salary:", salary);
}

employee("Trisha", "Developer", 15000);


// 4. Default Parameters

function welcome(name = "Guest") {
    console.log("Welcome " + name);
}

welcome("Trisha");
welcome();


// 5. Return Statement

function multiply(a, b) {
    return a * b;
}

let result = multiply(10, 5);

console.log("Multiplication:", result);


// 6. Return Multiple Calculations

function calculate(a, b) {
    let addition = a + b;
    let subtraction = a - b;
    let multiplication = a * b;

    return {
        addition,
        subtraction,
        multiplication
    };
}

let answer = calculate(20, 10);

console.log(answer.addition);
console.log(answer.subtraction);
console.log(answer.multiplication);


// 7. Function with Return and Condition

function checkResult(marks) {
    if (marks >= 35) {
        return "Pass";
    }

    return "Fail";
}

console.log(checkResult(80));
console.log(checkResult(25));


// 8. Early Return

function calculateDiscount(price) {
    if (price <= 0) {
        return "Invalid Price";
    }

    return price * 0.10;
}

console.log(calculateDiscount(1000));
console.log(calculateDiscount(-100));
