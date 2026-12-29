
// ==========================================
// CALLBACKS IN DEPTH
// ==========================================

// 1. Synchronous Callback

function calculate(a, b, callback) {
    const result = a + b;

    callback(result);
}

calculate(10, 20, function (result) {
    console.log("Result:", result);
});


// 2. Callback with Arrow Function

function processUser(name, callback) {
    callback(name);
}

processUser("Trisha", (name) => {
    console.log("Welcome", name);
});


// 3. Asynchronous Callback

console.log("Start");

setTimeout(() => {
    console.log("Task completed");
}, 2000);

console.log("End");


// 4. Simulated Data Loading

function fetchUser(callback) {
    setTimeout(() => {
        const user = {
            id: 1,
            name: "Trisha"
        };

        callback(user);
    }, 1000);
}

fetchUser((user) => {
    console.log("User Data:", user);
});


// 5. Callback Hell Example

function getUser(callback) {
    setTimeout(() => {
        console.log("User fetched");

        callback();
    }, 500);
}

function getOrders(callback) {
    setTimeout(() => {
        console.log("Orders fetched");

        callback();
    }, 500);
}

function getPayment(callback) {
    setTimeout(() => {
        console.log("Payment fetched");

        callback();
    }, 500);
}

getUser(() => {
    getOrders(() => {
        getPayment(() => {
            console.log("All operations completed");
        });
    });
});
