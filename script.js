"use strict";

const display = document.getElementById("display");
const themeButton = document.getElementById("changeBg");

const clearButton = document.getElementById("clear");
const backspaceButton = document.getElementById("backspace");
const decimalButton = document.getElementById("decimal");
const equalsButton = document.getElementById("equals");

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operation]");

let currentInput = "0";
let previousInput = null;
let operator = null;
let waitingForInput = false;
let hasError = false;''

function updateDisplay(value = currentInput) {
    display.value = value;
}

function clearDisplay() {
    currentInput = "0";
    previousInput = null;
    operator = null;
    waitingForInput = false;
    hasError = false;
    updateDisplay();
}

function backspace() {
    if (hasError || waitingForInput) return;

    currentInput = currentInput.slice(0, -1);
    if (!currentInput || currentInput === "-") currentInput = "0";
    updateDisplay();
}

function appendNumber(number) {
    if (hasError) clearDisplay();

    if (waitingForInput) {
        currentInput = "0";
        waitingForInput = false;
    }

    if (number === ".") {
        if (currentInput.includes(".")) return;
        if (currentInput === "0") {
            currentInput = "0.";
        } else {
            currentInput += ".";
        }
    } else {
        currentInput = currentInput === "0" ? number : currentInput + number;
    }

    updateDisplay();
}

function performCalculation() {
    if (previousInput === null || operator === null) return null;

    const previous = Number(previousInput);
    const current = Number(currentInput);

    switch (operator) {
        case "+": return previous + current;
        case "-": return previous - current;
        case "×": return previous * current;
        case "÷":
            if (current === 0) return null;
            return previous / current;
        default: return null;
    }
}

function formatResult(result) {
    return Number.isInteger(result)
        ? result.toString()
        : String(Number(result.toPrecision(12)));
}

function setOperator(nextOperator) {
    if (hasError) clearDisplay();

    if (operator && !waitingForInput) {
        const result = performCalculation();

        if (result === null) {
            showError();
            return;
        }

        currentInput = formatResult(result);
        updateDisplay();
    }

    previousInput = currentInput;
    operator = nextOperator;
    waitingForInput = true;
}

function calculate() {
    if (operator === null || previousInput === null || waitingForInput) return;

    const result = performCalculation();

    if (result === null) {
        showError();
        return;
    }

    currentInput = formatResult(result);
    previousInput = null;
    operator = null;
    waitingForInput = true;
    updateDisplay();
}

function showError() {
    hasError = true;
    currentInput = "0";
    previousInput = null;
    operator = null;
    waitingForInput = true;
    updateDisplay("Error");
}

numberButtons.forEach((button) => {
    button.addEventListener("click", () => appendNumber(button.dataset.number));
});

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => setOperator(button.dataset.operation));
});

clearButton.addEventListener("click", clearDisplay);
backspaceButton.addEventListener("click", backspace);
decimalButton.addEventListener("click", () => appendNumber("."));
equalsButton.addEventListener("click", calculate);

themeButton.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    themeButton.setAttribute("aria-pressed", String(isDark));
});

document.addEventListener("keydown", (event) => {
    if (/^[0-9]$/.test(event.key)) appendNumber(event.key);
    if (event.key === "." || event.key === ",") appendNumber(".");
    if (["+", "-", "*", "×", "/", "÷"].includes(event.key)) {
        setOperator(event.key === "*" ? "×" : event.key === "/" ? "÷" : event.key);
    }
    if (event.key === "Enter" || event.key === "=") calculate();
    if (event.key === "Backspace") backspace();
    if (event.key === "Escape") clearDisplay();
});

updateDisplay();