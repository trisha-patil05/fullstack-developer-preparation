
// ==========================================
// JAVASCRIPT ASYNC / AWAIT
// ==========================================

// 1. Basic Async Function

async function greet() {
    return "Hello Trisha!";
}

greet().then(result => {
    console.log(result);
});


// 2. Await with Promise

function fetchUser() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                id: 1,
                name: "Trisha"
            });
        }, 1000);
    });
}

async function getUser() {
    const user = await fetchUser();

    console.log("User:", user);
}

getUser();


// 3. Async/Await with Error Handling

function fetchData() {
    return new Promise((resolve, reject) => {
        const success = true;

        setTimeout(() => {
            if (success) {
                resolve("Data loaded");
            } else {
                reject(new Error("Failed to load data"));
            }
        }, 1000);
    });
}

async function loadData() {
    try {
        const result = await fetchData();

        console.log(result);
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        console.log("Loading completed");
    }
}

loadData();


// 4. Sequential Async Operations

function getProfile() {
    return Promise.resolve("Profile Loaded");
}

function getOrders() {
    return Promise.resolve("Orders Loaded");
}

async function loadProfileAndOrders() {
    const profile = await getProfile();

    console.log(profile);

    const orders = await getOrders();

    console.log(orders);
}

loadProfileAndOrders();


// 5. Parallel Async Operations

async function loadAllData() {
    const [profile, orders] = await Promise.all([
        getProfile(),
        getOrders()
    ]);

    console.log(profile);
    console.log(orders);
}

loadAllData();


// 6. Fetch API Example

async function getPosts() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1"
        );

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        const data = await response.json();

        console.log("Post Data:", data);
    } catch (error) {
        console.log("Fetch Error:", error.message);
    }
}

getPosts();
