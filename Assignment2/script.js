// Question 1: Display even numbers from 1 to 100.
function getEvenNumbers() {
    const evenNumbers = [];
    for (let number = 1; number <= 100; number++) {
        if (number % 2 === 0) evenNumbers.push(number);
    }
    return evenNumbers;
}

// Question 2: Calculator using switch inside a function.
function calculate(num1, num2, operator) {
    switch (operator) {
        case "+": return num1 + num2;
        case "-": return num1 - num2;
        case "*": return num1 * num2;
        case "/":
            if (num2 === 0) throw new Error("Division by zero is not allowed.");
            return num1 / num2;
        default: throw new Error("Invalid operation.");
    }
}

// Question 3: Tax is calculated on the entire salary.
function findTax(salary) {
    if (!Number.isFinite(salary) || salary < 0) {
        throw new Error("Enter a valid non-negative salary.");
    }

    let taxRate;
    switch (true) {
        case (salary > 0 && salary <= 500000): taxRate = 0; break;
        case (salary > 500000 && salary <= 1000000): taxRate = 0.10; break;
        case (salary > 1000000 && salary <= 1500000): taxRate = 0.20; break;
        case (salary > 1500000): taxRate = 0.30; break;
        case (salary === 0): taxRate = 0; break;
        default: throw new Error("Unable to calculate tax.");
    }
    return { rate: taxRate, tax: salary * taxRate };
}

// Question 4: Pad the shorter number with leading zeroes.
// Example: 6 and 34 => (0 * 3) + (6 * 4) = 24.
function sumOfCorrespondingDigitProducts(n1, n2) {
    if (!Number.isSafeInteger(n1) || !Number.isSafeInteger(n2) || n1 < 0 || n2 < 0) {
        throw new Error("Enter non-negative whole numbers.");
    }

    const length = Math.max(String(n1).length, String(n2).length);
    const digits1 = String(n1).padStart(length, "0");
    const digits2 = String(n2).padStart(length, "0");
    let sum = 0;
    const calculations = [];

    for (let i = 0; i < length; i++) {
        const a = Number(digits1[i]);
        const b = Number(digits2[i]);
        sum += a * b;
        calculations.push(`(${a} × ${b})`);
    }
    return { sum, calculation: calculations.join(" + ") };
}

// Button events connect the functions to the webpage.
document.getElementById("showEvenBtn").addEventListener("click", () => {
    document.getElementById("evenResult").textContent = getEvenNumbers().join(", ");
});

document.getElementById("calculateBtn").addEventListener("click", () => {
    const a = document.getElementById("num1").value;
    const b = document.getElementById("num2").value;
    const operator = document.getElementById("operation").value;
    const output = document.getElementById("calculatorResult");
    if (a === "" || b === "") { output.textContent = "Please enter both numbers."; return; }
    try {
        output.textContent = `Result: ${calculate(Number(a), Number(b), operator)}`;
    } catch (error) { output.textContent = error.message; }
});

document.getElementById("taxBtn").addEventListener("click", () => {
    const value = document.getElementById("salary").value;
    const output = document.getElementById("taxResult");
    if (value === "") { output.textContent = "Please enter a salary."; return; }
    try {
        const result = findTax(Number(value));
        output.textContent = `Tax rate: ${result.rate * 100}% | Tax amount: ₹${result.tax.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
    } catch (error) { output.textContent = error.message; }
});

document.getElementById("digitBtn").addEventListener("click", () => {
    const a = document.getElementById("digitNum1").value;
    const b = document.getElementById("digitNum2").value;
    const output = document.getElementById("digitResult");
    if (a === "" || b === "") { output.textContent = "Please enter both whole numbers."; return; }
    try {
        const result = sumOfCorrespondingDigitProducts(Number(a), Number(b));
        output.textContent = `${result.calculation} = ${result.sum}`;
    } catch (error) { output.textContent = error.message; }
});
