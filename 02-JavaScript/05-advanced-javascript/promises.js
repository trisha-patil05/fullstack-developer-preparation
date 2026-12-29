
// ==========================================
// JAVASCRIPT PROMISES
// ==========================================

// 1. Creating a Promise

const myPromise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Operation Successful");
    } else {
        reject("Operation Failed");
    }
});


// 2. Consuming a Promise

myPromise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Promise Completed");
    });


// 3. Promise with setTimeout

function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data fetched successfully");
        }, 2000);
    });
}

fetchData()
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    });


// 4. Rejected Promise

const errorPromise = new Promise((resolve, reject) => {
    reject("Something went wrong");
});

errorPromise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log("Error:", error);
    });


// 5. Promise Chaining

function getNumber() {
    return Promise.resolve(10);
}

getNumber()
    .then(number => {
        console.log("Original:", number);

        return number * 2;
    })
    .then(result => {
        console.log("Doubled:", result);

        return result + 5;
    })
    .then(finalResult => {
        console.log("Final:", finalResult);
    })
    .catch(error => {
        console.log(error);
    });


// 6. Promise.all()

const promiseOne = Promise.resolve("User Data");
const promiseTwo = Promise.resolve("Order Data");
const promiseThree = Promise.resolve("Payment Data");

Promise.all([
    promiseOne,
    promiseTwo,
    promiseThree
])
    .then(results => {
        console.log("All Results:", results);
    })
    .catch(error => {
        console.log(error);
    });


// 7. Promise.allSettled()

Promise.allSettled([
    Promise.resolve("Success"),
    Promise.reject("Failed")
])
    .then(results => {
        console.log(results);
    });


// 8. Promise.race()

Promise.race([
    new Promise(resolve => {
        setTimeout(() => resolve("First"), 1000);
    }),

    new Promise(resolve => {
        setTimeout(() => resolve("Second"), 2000);
    })
])
    .then(result => {
        console.log("Winner:", result);
    });
