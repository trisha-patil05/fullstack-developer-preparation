
// ==========================================
// JAVASCRIPT HOISTING
// ==========================================

// 1. Function Declaration Hoisting

greet();

function greet() {
    console.log("Hello Trisha!");
}


// 2. var Hoisting

console.log(age); // undefined

var age = 20;

console.log(age); // 20


// 3. let Hoisting

// console.log(city); // ReferenceError

let city = "Surat";

console.log(city);


// 4. const Hoisting

// console.log(company); // ReferenceError

const company = "WRT Infotech";

console.log(company);


// 5. Function Expression

// sayHello(); // TypeError: sayHello is not a function

var sayHello = function () {
    console.log("Hello!");
};

sayHello();


// 6. Function Declaration vs Expression

showMessage();

function showMessage() {
    console.log("Function declaration works before definition");
}


// 7. Block Scope

{
    let blockValue = "Inside Block";

    console.log(blockValue);
}

// console.log(blockValue); // ReferenceError


// 8. var inside Block

{
    var globalLikeValue = "Accessible outside block";
}

console.log(globalLikeValue);
