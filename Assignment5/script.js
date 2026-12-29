
function calculate(operator) {

    
    const num1 = document.getElementById("num1").value;
    const num2 = document.getElementById("num2").value;

    const output = document.getElementById("output");

  
    if (num1.trim() === "" || num2.trim() === "") {
        output.textContent = "Please enter both numbers!";
        return;
    }

    const a = Number(num1);
    const b = Number(num2);

    let result;

    switch (operator) {

        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            if (b === 0) {
                output.textContent = "Cannot divide by zero!";
                return;
            }

            result = a / b;
            break;

        default:
            output.textContent = "Invalid operation!";
            return;
    }

   
    output.textContent = "Result: " + result;
}
