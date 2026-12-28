
// ==========================================
// JAVASCRIPT FUNCTION BASICS
// ==========================================

// 1. Basic Function Declaration

function greet() {
    console.log("Hello Trisha!");
    console.log("Welcome to JavaScript Learning");
}

// Function Call
greet();


// 2. Function Reusability

function sayHello() {
    console.log("Hello!");
}

sayHello();
sayHello();
sayHello();


// 3. Function for Addition

function addition() {
    let a = 10;
    let b = 20;

    let result = a + b;

    console.log("Addition:", result);
}

addition();


// 4. Function for Employee Details

function employeeDetails() {
    console.log("Name: Trisha");
    console.log("Role: Full Stack Developer Intern");
    console.log("Company: WRT Infotech");
}

employeeDetails();


// 5. Function with Conditional Logic

function checkAge() {
    let age = 20;

    if (age >= 18) {
        console.log("Eligible");
    } else {
        console.log("Not Eligible");
    }
}

checkAge();


// 6. Calling One Function Inside Another

function welcomeMessage() {
    console.log("Welcome to our application!");
}

function startApplication() {
    console.log("Application Started");

    welcomeMessage();
}

startApplication();
