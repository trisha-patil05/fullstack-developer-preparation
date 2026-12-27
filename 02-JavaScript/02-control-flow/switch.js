// ==========================================
// SWITCH STATEMENT
// ==========================================

// 1. Basic Switch
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    default:
        console.log("Invalid Day");
}

// 2. HTTP Methods Example
let method = "POST";

switch (method) {
    case "GET":
        console.log("Fetch Data");
        break;

    case "POST":
        console.log("Create Data");
        break;

    case "PUT":
        console.log("Update Complete Data");
        break;

    case "PATCH":
        console.log("Update Partial Data");
        break;

    case "DELETE":
        console.log("Delete Data");
        break;

    default:
        console.log("Invalid HTTP Method");
}

// 3. Calculator
let num1 = 20;
let num2 = 10;
let operator = "+";

switch (operator) {
    case "+":
        console.log(num1 + num2);
        break;

    case "-":
        console.log(num1 - num2);
        break;

    case "*":
        console.log(num1 * num2);
        break;

    case "/":
        if (num2 !== 0) {
            console.log(num1 / num2);
        } else {
            console.log("Cannot divide by zero");
        }
        break;

    default:
        console.log("Invalid Operator");
}