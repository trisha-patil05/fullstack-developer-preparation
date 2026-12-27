// ==========================================
// JAVASCRIPT OPERATORS
// ==========================================

// 1. Arithmetic Operators
let a = 20;
let b = 10;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);
console.log("Exponent:", a ** 2);

// 2. Assignment Operators
let number = 10;

number += 5;
console.log(number);

number -= 3;
console.log(number);

number *= 2;
console.log(number);

// 3. Comparison Operators
let x = 10;
let y = 20;

console.log(x > y);
console.log(x < y);
console.log(x >= y);
console.log(x <= y);
console.log(x === y);
console.log(x !== y);

// 4. == vs ===
console.log(5 == "5");  // true
console.log(5 === "5"); // false

// 5. Logical Operators
let hasDegree = true;
let hasSkills = true;

console.log(hasDegree && hasSkills);
console.log(hasDegree || hasSkills);
console.log(!hasDegree);

// 6. Ternary Operator
let age = 20;

let result = age >= 18 ? "Adult" : "Minor";

console.log(result);

// 7. Increment and Decrement
let count = 5;

count++;
console.log(count);

count--;
console.log(count);

// 8. Real-life Example
let productPrice = 1000;
let quantity = 2;

let totalPrice = productPrice * quantity;

console.log("Total:", totalPrice);

if (totalPrice >= 1500) {
    console.log("You are eligible for a discount.");
} else {
    console.log("No discount available.");
}