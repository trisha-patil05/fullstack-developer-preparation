
// ==========================================
// FUNCTION EXPRESSIONS
// ==========================================

// 1. Basic Function Expression

const greet = function () {
    console.log("Hello Trisha!");
};

greet();


// 2. Function Expression with Parameters

const add = function (a, b) {
    return a + b;
};

console.log(add(10, 20));


// 3. Subtraction

const subtract = function (a, b) {
    return a - b;
};

console.log(subtract(50, 20));


// 4. Employee Information

const getEmployee = function (name, role) {
    return {
        name: name,
        role: role
    };
};

console.log(getEmployee("Trisha", "Developer"));


// 5. Function Expression with Condition

const checkAge = function (age) {
    if (age >= 18) {
        return "Adult";
    }

    return "Minor";
};

console.log(checkAge(20));


// 6. Difference in Hoisting

// Function declaration can be called before declaration.
sayHello();

function sayHello() {
    console.log("Hello!");
}

// Function expression cannot be used before initialization.
// sayWelcome();

const sayWelcome = function () {
    console.log("Welcome!");
};

sayWelcome();
