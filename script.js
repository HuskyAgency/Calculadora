const display = document.getElementById("display");
const keys = document.querySelector(".keys");
const themeToggle = document.getElementById("themeToggle");

let current = "0";
let previous = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = current;
}

function clearAll() {
  current = "0";
  previous = null;
  operator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

function inputNumber(number) {
  if (current === "0" || shouldResetDisplay) {
    current = number;
    shouldResetDisplay = false;
    updateDisplay();
    return;
  }

  if (current.length < 12) {
    current += number;
    updateDisplay();
  }
}

function compute() {
  if (operator === null || previous === null) return;

  const first = Number(previous);
  const second = Number(current);
  let result;

  if (operator === "+") result = first + second;
  if (operator === "-") result = first - second;
  if (operator === "*") result = first * second;
  if (operator === "/") {
    if (second === 0) {
      current = "Error";
      previous = null;
      operator = null;
      shouldResetDisplay = true;
      updateDisplay();
      return;
    }
    result = first / second;
  }

  current = Number.isInteger(result) ? String(result) : String(Number(result.toFixed(8)));
  if (current.length > 12) {
    current = Number(result).toExponential(6);
  }

  previous = null;
  operator = null;
  shouldResetDisplay = true;
  updateDisplay();
}

function setOperator(nextOperator) {
  if (operator && !shouldResetDisplay) {
    compute();
  }
  previous = current;
  operator = nextOperator;
  shouldResetDisplay = true;
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === "number") {
    inputNumber(value);
    return;
  }

  if (action === "operator") {
    setOperator(value);
    return;
  }

  if (action === "equals") {
    compute();
    return;
  }

  if (action === "clear") {
    clearAll();
  }
});

window.addEventListener("keydown", (event) => {
  if (/^[0-9]$/.test(event.key)) {
    inputNumber(event.key);
  }

  if (["+", "-", "*", "/"].includes(event.key)) {
    setOperator(event.key);
  }

  if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    compute();
  }

  if (event.key === "Escape" || event.key.toLowerCase() === "c") {
    clearAll();
  }
});

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

const storedTheme = localStorage.getItem("calculator-theme") || "light";
applyTheme(storedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("calculator-theme", nextTheme);
});

updateDisplay();

