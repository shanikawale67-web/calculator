let current = "";       
let previous = "";      
let operator = "";     
let showingResult = false;

const display = document.getElementById("display");


function updateDisplay() {
  const text = `${previous} ${operator} ${current}`.trim();
  display.textContent = text || "0";
}


function pressNumber(num) {
  if (showingResult) {               
    current = "";
    showingResult = false;
  }
  if (num === "." && current.includes(".")) return; 

  if (num === "." && current === "") current = "0.";
  else if (current === "0" && num !== ".") current = num;
  else current += num;

  updateDisplay();
}


function pressOperator(op) {
  if (current === "Error") return;
  if (current === "" && previous === "") return;

  if (current !== "") {
    if (previous !== "") calculate();  
    if (current === "Error") return;
    previous = current;
    current = "";
  }
  operator = op;
  showingResult = false;
  updateDisplay();
}


function calculate() {
  if (previous === "" || current === "") return;

  const a = Number(previous);
  const b = Number(current);
  let result;

  if (operator === "+") result = a + b;
  if (operator === "-") result = a - b;
  if (operator === "*") result = a * b;
  if (operator === "/") result = b === 0 ? "Error" : a / b;

  
  if (result !== "Error") result = Number(result.toFixed(10));

  current = String(result);
  previous = "";
  operator = "";
  showingResult = true;
  updateDisplay();
}


function clearAll() {
  current = "";
  previous = "";
  operator = "";
  showingResult = false;
  updateDisplay();
}


function deleteLast() {
  if (showingResult) return clearAll();

  if (current !== "") current = current.slice(0, -1);
  else operator = "", current = previous, previous = "";

  if (current === "-") current = "";
  updateDisplay();
}
