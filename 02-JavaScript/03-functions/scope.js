
// ==========================================
// JAVASCRIPT SCOPE
// ==========================================

// 1. Global Scope

let company = "WRT Infotech";

function showCompany() {
    console.log(company);
}

showCompany();

console.log(company);


// 2. Function Scope

function employeeDetails() {
    let employeeName = "Trisha";

    console.log(employeeName);
}

employeeDetails();

// console.log(employeeName);
// Error: employeeName is not accessible outside function


// 3. Block Scope

if (true) {
    let city = "Surat";
    const country = "India";

    console.log(city);
    console.log(country);
}

// console.log(city);
// Error: city is block scoped


// 4. var and Block Scope

if (true) {
    var age = 20;
}

console.log(age); // 20


// 5. Lexical Scope

function outerFunction() {
    let outerVariable = "I am from outer function";

    function innerFunction() {
        console.log(outerVariable);
    }

    innerFunction();
}

outerFunction();


// 6. Nested Scope

let globalMessage = "Global";

function outer() {
    let outerMessage = "Outer";

    function inner() {
        let innerMessage = "Inner";

        console.log(globalMessage);
        console.log(outerMessage);
        console.log(innerMessage);
    }

    inner();
}

outer();
