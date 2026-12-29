
// ==========================================
// JAVASCRIPT CLOSURES
// ==========================================

// 1. Basic Closure

function outerFunction() {
    let message = "Hello Trisha";

    function innerFunction() {
        console.log(message);
    }

    return innerFunction;
}

const result = outerFunction();

result();


// 2. Counter Using Closure

function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log("Count:", count);
    };
}

const counter = createCounter();

counter(); // 1
counter(); // 2
counter(); // 3


// 3. Multiple Independent Closures

const counterOne = createCounter();
const counterTwo = createCounter();

counterOne(); // 1
counterOne(); // 2

counterTwo(); // 1


// 4. Private Variables

function createBankAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            if (amount <= 0) {
                return "Invalid amount";
            }

            balance += amount;

            return "Deposit successful";
        },

        getBalance() {
            return balance;
        }
    };
}

const account = createBankAccount(5000);

console.log(account.getBalance());

account.deposit(1000);

console.log(account.getBalance());


// 5. Function Factory

function multiplyBy(number) {
    return function (value) {
        return value * number;
    };
}

const double = multiplyBy(2);
const triple = multiplyBy(3);

console.log(double(10)); // 20
console.log(triple(10)); // 30


// 6. Closure with setTimeout

function delayedMessage() {
    let message = "Learning JavaScript";

    setTimeout(function () {
        console.log(message);
    }, 1000);
}

delayedMessage();
