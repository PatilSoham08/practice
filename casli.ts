// This variable remembers which operation button was clicked last
// so the Submit button knows what to do
let lastOp: string = "+";

// This function does the actual math
function calculate(op: string): void {

  // Save the operation so Submit can use it later
  lastOp = op;

  // Get the input boxes from the HTML page
  const num1Input = document.getElementById("num1") as HTMLInputElement;
  const num2Input = document.getElementById("num2") as HTMLInputElement;
  const resultInput = document.getElementById("result") as HTMLInputElement;

  // Convert the text in the input boxes into numbers
  const num1: number = Number(num1Input.value);
  const num2: number = Number(num2Input.value);

  // This will store the final answer
  let result: number = 0;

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
document.getElementById("btnAdd")!.addEventListener("click", () => calculate("+"));

// When the - button is clicked, run calculate with "-"
document.getElementById("btnSub")!.addEventListener("click", () => calculate("-"));

// When the * button is clicked, run calculate with "*"
document.getElementById("btnMul")!.addEventListener("click", () => calculate("*"));

// When the / button is clicked, run calculate with "/"
document.getElementById("btnDiv")!.addEventListener("click", () => calculate("/"));

// When Submit is clicked, run calculate again using the last operation picked
document.getElementById("btnSubmit")!.addEventListener("click", () => calculate(lastOp));