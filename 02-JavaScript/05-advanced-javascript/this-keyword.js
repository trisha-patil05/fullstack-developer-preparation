
// ==========================================
// JAVASCRIPT THIS KEYWORD
// ==========================================

// 1. this Inside Object Method

const employee = {
    name: "Trisha",
    role: "Developer",

    displayDetails: function () {
        console.log(this.name);
        console.log(this.role);
    }
};

employee.displayDetails();


// 2. this in Regular Function

function showThis() {
    console.log(this);
}

showThis();


// 3. this in Arrow Function

const user = {
    name: "Trisha",

    greet: function () {
        const innerFunction = () => {
            console.log("Hello", this.name);
        };

        innerFunction();
    }
};

user.greet();


// 4. Arrow Function as Object Method

const person = {
    name: "Trisha",

    greet: () => {
        console.log(this.name);
    }
};

person.greet(); // Usually undefined in Node.js


// 5. Constructor Function

function Employee(name, role) {
    this.name = name;
    this.role = role;
}

const employeeOne = new Employee(
    "Trisha",
    "Full Stack Developer"
);

console.log(employeeOne);


// 6. call()

function introduce(city, company) {
    console.log(
        this.name + " works in " + city + " at " + company
    );
}

const userOne = {
    name: "Trisha"
};

introduce.call(userOne, "Surat", "WRT Infotech");


// 7. apply()

introduce.apply(
    userOne,
    ["Surat", "WRT Infotech"]
);


// 8. bind()

const boundFunction = introduce.bind(
    userOne,
    "Surat",
    "WRT Infotech"
);

boundFunction();
