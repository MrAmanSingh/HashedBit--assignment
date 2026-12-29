
/* =========================================
   JS PRACTICE 1 - DELTA
   HASHEDBIT INTERNSHIP ASSIGNMENT 9
========================================= */


/* Q1. Declare variables using var, let and const */

function demonstrateVariableScope() {

    var varVariable = "I am declared using var";

    let letVariable = "I am declared using let";

    const constVariable = "I am declared using const";

    let blockVariables = {};

    if (true) {

        var varInsideBlock = "var is accessible outside this block";

        let letInsideBlock = "let is accessible only inside this block";

        const constInsideBlock = "const is accessible only inside this block";

        blockVariables = {
            letInsideBlock,
            constInsideBlock
        };
    }

    return {
        varVariable,
        letVariable,
        constVariable,
        varInsideBlock,
        blockVariables,

        scopeExplanation:
            "var has function scope, whereas let and const have block scope."
    };
}


/* Q2. Create fruits array and return the second fruit */

const fruits = [
    "Apple",
    "Banana",
    "Mango",
    "Orange",
    "Grapes"
];

function getSecondFruit(array) {
    return array[1];
}


/* Q3. Add an element using push() and remove it using pop() */

function pushAndPop(array, newElement) {

    array.push(newElement);

    array.pop();

    return array;
}


/* Q4. Square each number using map() */

const numbersForSquare = [2, 4, 6, 8, 10];

function squareNumbers(array) {

    return array.map(number => number * number);
}


/* Q5. Filter out even numbers using filter() */

const numbersForFilter = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function filterOddNumbers(array) {

    return array.filter(number => number % 2 !== 0);
}


/* Q6. Create person object and log a greeting */

const person = {
    name: "John",
    age: 25,
    occupation: "Software Developer"
};

function greetPerson(person) {

    const message =
        `Hello! My name is ${person.name}. I am ${person.age} years old and I work as a ${person.occupation}.`;

    console.log(message);

    return message;
}


/* Q7. Calculate rectangle area using an object */

const rectangle = {
    width: 10,
    height: 5
};

function calculateArea(rectangle) {

    return rectangle.width * rectangle.height;
}


/* Q8. Return object keys using Object.keys() */

const student = {
    name: "Rahul",
    age: 22,
    course: "Java Full Stack",
    city: "Bengaluru"
};

function getObjectKeys(object) {

    return Object.keys(object);
}


/* Q9. Merge two objects using Object.assign() */

const firstObject = {
    name: "John",
    age: 25
};

const secondObject = {
    occupation: "Developer",
    city: "Bengaluru"
};

function mergeObjects(object1, object2) {

    return Object.assign({}, object1, object2);
}


/* Q10. Calculate sum using reduce() */

const numbersForSum = [10, 20, 30, 40, 50];

function calculateSum(array) {

    return array.reduce(
        (total, number) => total + number,
        0
    );
}


/* =========================================
   DISPLAY ALL QUESTION OUTPUTS
========================================= */

function displayResult(question, title, result) {

    const output = document.getElementById("output");

    const card = document.createElement("div");
    card.className = "result-card";

    const heading = document.createElement("h3");
    heading.textContent = `${question}. ${title}`;

    const resultText = document.createElement("pre");

    resultText.textContent =
        typeof result === "string"
            ? result
            : JSON.stringify(result, null, 2);

    card.appendChild(heading);
    card.appendChild(resultText);

    output.appendChild(card);
}


/* RUN ALL PROGRAMS */

function runAllPrograms() {

    const output = document.getElementById("output");

    output.innerHTML = "";

    // Q1
    displayResult(
        "Q1",
        "Variable Scope (var, let and const)",
        demonstrateVariableScope()
    );

    // Q2
    displayResult(
        "Q2",
        "Second Fruit",
        getSecondFruit(fruits)
    );

    // Q3
    const sampleArray = [10, 20, 30];

    displayResult(
        "Q3",
        "Push and Pop Operations",
        pushAndPop(sampleArray, 40)
    );

    // Q4
    displayResult(
        "Q4",
        "Square Numbers Using Map",
        squareNumbers(numbersForSquare)
    );

    // Q5
    displayResult(
        "Q5",
        "Odd Numbers Using Filter",
        filterOddNumbers(numbersForFilter)
    );

    // Q6
    displayResult(
        "Q6",
        "Person Greeting",
        greetPerson(person)
    );

    // Q7
    displayResult(
        "Q7",
        "Rectangle Area",
        calculateArea(rectangle)
    );

    // Q8
    displayResult(
        "Q8",
        "Object Keys",
        getObjectKeys(student)
    );

    // Q9
    displayResult(
        "Q9",
        "Merge Two Objects",
        mergeObjects(firstObject, secondObject)
    );

    // Q10
    displayResult(
        "Q10",
        "Sum Using Reduce",
        calculateSum(numbersForSum)
    );
}


// Button event
document
    .getElementById("runButton")
    .addEventListener("click", runAllPrograms);
