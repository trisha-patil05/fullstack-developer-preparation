// ==========================================
// IF, ELSE IF, ELSE
// ==========================================

// 1. Simple if
let age = 20;

if (age >= 18) {
    console.log("Eligible to vote");
}

// 2. if-else
let number = 7;

if (number % 2 === 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}

// 3. else-if
let marks = 85;

if (marks >= 90) {
    console.log("Grade A+");
} else if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 60) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// 4. Nested if
let username = "admin";
let password = "12345";

if (username === "admin") {
    if (password === "12345") {
        console.log("Login Successful");
    } else {
        console.log("Incorrect Password");
    }
} else {
    console.log("User Not Found");
}

// 5. Multiple Conditions
let hasDegree = true;
let hasExperience = false;

if (hasDegree && hasExperience) {
    console.log("Eligible for experienced role");
} else if (hasDegree) {
    console.log("Eligible for fresher role");
} else {
    console.log("Degree required");
}

// 6. Real-life Product Discount
let price = 2000;

if (price >= 5000) {
    console.log("20% Discount");
} else if (price >= 2000) {
    console.log("10% Discount");
} else {
    console.log("No Discount");
}