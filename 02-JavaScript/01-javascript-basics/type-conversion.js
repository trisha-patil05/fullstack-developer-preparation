// ==========================================
// TYPE CONVERSION AND TYPE COERCION
// ==========================================

// 1. String to Number
let price = "500";

console.log(typeof price);

let convertedPrice = Number(price);

console.log(convertedPrice);
console.log(typeof convertedPrice);

// 2. Number to String
let age = 20;

let convertedAge = String(age);

console.log(convertedAge);
console.log(typeof convertedAge);

// 3. Number to Boolean
console.log(Boolean(1));  // true
console.log(Boolean(0));  // false
console.log(Boolean("")); // false
console.log(Boolean("Hello")); // true

// 4. Implicit Conversion
console.log("5" + 2); // 52
console.log("5" - 2); // 3
console.log("5" * 2); // 10
console.log("10" / 2); // 5

// 5. NaN
let value = Number("Hello");

console.log(value);
console.log(Number.isNaN(value));

// 6. User Input Example
let userInput = "100";

let amount = Number(userInput);

console.log("Amount:", amount + 50);

// 7. Invalid Input Handling
let marksInput = "abc";
let marks = Number(marksInput);

if (Number.isNaN(marks)) {
    console.log("Please enter a valid number.");
} else {
    console.log("Marks:", marks);
}