// ==========================================
// LOOPS IN JAVASCRIPT
// ==========================================

// 1. For Loop
for (let i = 1; i <= 5; i++) {
    console.log("Number:", i);
}

// 2. While Loop
let count = 1;

while (count <= 5) {
    console.log("Count:", count);
    count++;
}

// 3. Do-While Loop
let number = 1;

do {
    console.log("Number:", number);
    number++;
} while (number <= 5);

// 4. For...of Loop
let skills = ["HTML", "CSS", "JavaScript", "React"];

for (let skill of skills) {
    console.log(skill);
}

// 5. For...in Loop
let employee = {
    name: "Trisha",
    role: "Developer",
    city: "Surat"
};

for (let key in employee) {
    console.log(key, ":", employee[key]);
}

// 6. Break
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        break;
    }

    console.log(i);
}

// 7. Continue
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        continue;
    }

    console.log(i);
}

// 8. Nested Loop - Multiplication Table
for (let i = 1; i <= 5; i++) {
    console.log("Table of:", i);

    for (let j = 1; j <= 10; j++) {
        console.log(i + " x " + j + " = " + (i * j));
    }
}

// 9. Sum of Numbers
let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum += i;
}

console.log("Sum:", sum);

// 10. Odd Numbers
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        continue;
    }

    console.log("Odd:", i);
}