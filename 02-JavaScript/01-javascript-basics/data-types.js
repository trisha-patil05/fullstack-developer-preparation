// ==========================================
// JAVASCRIPT DATA TYPES
// ==========================================

// 1. String
let name = "Trisha";
console.log(name);
console.log(typeof name);

// 2. Number
let age = 20;
let percentage = 88.5;

console.log(age);
console.log(typeof age);

console.log(percentage);
console.log(typeof percentage);

// 3. Boolean
let isStudent = true;
let isWorking = false;

console.log(isStudent);
console.log(typeof isStudent);

// 4. Undefined
let address;

console.log(address);
console.log(typeof address);

// 5. Null
let salary = null;

console.log(salary);
console.log(typeof salary); // object (JavaScript quirk)

// 6. BigInt
let largeNumber = 12345678901234567890n;

console.log(largeNumber);
console.log(typeof largeNumber);

// 7. Symbol
let id = Symbol("employeeId");

console.log(id);
console.log(typeof id);

// 8. Object
let employee = {
    name: "Trisha",
    age: 20,
    role: "Developer"
};

console.log(employee);
console.log(typeof employee);

// 9. Array
let skills = ["HTML", "CSS", "JavaScript"];

console.log(skills);
console.log(typeof skills);
console.log(Array.isArray(skills));

// 10. Function
function greet() {
    console.log("Hello Trisha!");
}

greet();
console.log(typeof greet);

// 11. Primitive vs Reference
let firstNumber = 10;
let secondNumber = firstNumber;

secondNumber = 20;

console.log(firstNumber);  // 10
console.log(secondNumber); // 20

let firstUser = { name: "Trisha" };
let secondUser = firstUser;

secondUser.name = "Patil";

console.log(firstUser.name);  // Patil
console.log(secondUser.name); // Patil