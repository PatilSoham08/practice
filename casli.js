"use strict";
// This variable remembers which operation button was clicked last
// so the Submit button knows what to do
let lastOp = "+";
// This function does the actual math
function calculate(op) {
    // Save the operation so Submit can use it later
    lastOp = op;
    // Get the input boxes from the HTML page
    const num1Input = document.getElementById("num1");
    const num2Input = document.getElementById("num2");
    const resultInput = document.getElementById("result");
    // Convert the text in the input boxes into numbers
    const num1 = Number(num1Input.value);
    const num2 = Number(num2Input.value);
    // This will store the final answer
    let result = 0;
    // Check which operation was chosen and do the math
    if (op === "+") {
        result = num1 + num2;
    }
    else if (op === "-") {
        result = num1 - num2;
    }
    else if (op === "*") {
        result = num1 * num2;
    }
    else if (op === "/") {
        // Can't divide by zero, so show an error instead
        if (num2 === 0) {
            resultInput.value = "Cannot divide by 0";
            return; // stop the function here
        }
        result = num1 / num2;
    }
    // Show the answer in the Result box
    resultInput.value = result.toString();
}
// When the + button is clicked, run calculate with "+"
document.getElementById("btnAdd").addEventListener("click", () => calculate("+"));
// When the - button is clicked, run calculate with "-"
document.getElementById("btnSub").addEventListener("click", () => calculate("-"));
// When the * button is clicked, run calculate with "*"
document.getElementById("btnMul").addEventListener("click", () => calculate("*"));
// When the / button is clicked, run calculate with "/"
document.getElementById("btnDiv").addEventListener("click", () => calculate("/"));
// When Submit is clicked, run calculate again using the last operation picked
document.getElementById("btnSubmit").addEventListener("click", () => calculate(lastOp));
