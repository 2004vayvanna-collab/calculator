let firstNumber = "";
let secondNumber = "";
let currentOperator = "";
let resultDisplayed = false;

const display = document.getElementById("display");
const numButtons = document.querySelectorAll(".num");
const opButtons = document.querySelectorAll(".op");
const equalsButton = document.getElementById("equals");
const clearButton = document.getElementById("clear");
const decimalButton = document.getElementById("decimal");
const backspaceButton = document.getElementById("backspace");

// Basic math functions
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return "Error";
  return a / b;
}

function operate(operator, a, b) {
  switch(operator) {
    case "+": return add(a, b);
    case "-": return subtract(a, b);
    case "*": return multiply(a, b);
    case "/": return divide(a, b);
    default: return "Error";
  }
}

// Number buttons
numButtons.forEach(button => {
  button.addEventListener("click", () => {
    if (resultDisplayed) {
      firstNumber = "";
      resultDisplayed = false;
    }
    if (!currentOperator) {
      firstNumber += button.dataset.num;
      display.textContent = firstNumber;
    } else {
      secondNumber += button.dataset.num;
      display.textContent = secondNumber;
    }
  });
});

// Operator buttons
opButtons.forEach(button => {
  button.addEventListener("click", () => {
    if (firstNumber && secondNumber) {
      firstNumber = operate(currentOperator, Number(firstNumber), Number(secondNumber)).toString();
      secondNumber = "";
      display.textContent = firstNumber;
    }
    currentOperator = button.dataset.op;
    resultDisplayed = false;
  });
});

// Equals button
equalsButton.addEventListener("click", () => {
  if (firstNumber && secondNumber && currentOperator) {
    firstNumber = operate(currentOperator, Number(firstNumber), Number(secondNumber)).toString();
    display.textContent = firstNumber;
    secondNumber = "";
    currentOperator = "";
    resultDisplayed = true;
  }
});

// Clear button
clearButton.addEventListener("click", () => {
  firstNumber = "";
  secondNumber = "";
  currentOperator = "";
  display.textContent = "0";
  resultDisplayed = false;
});

// Decimal button
decimalButton.addEventListener("click", () => {
  if (!currentOperator) {
    if (!firstNumber.includes(".")) firstNumber += ".";
    display.textContent = firstNumber;
  } else {
    if (!secondNumber.includes(".")) secondNumber += ".";
    display.textContent = secondNumber;
  }
});

// Backspace button
backspaceButton.addEventListener("click", () => {
  if (!currentOperator) {
    firstNumber = firstNumber.slice(0, -1);
    display.textContent = firstNumber || "0";
  } else {
    secondNumber = secondNumber.slice(0, -1);
    display.textContent = secondNumber || "0";
  }
});
