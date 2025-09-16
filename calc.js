// Simple Calculator JavaScript

let display = document.getElementById("display");

// Add value to display
function appendValue(value) {
  display.value += value;
}

// Clear all input
function clearDisplay() {
  display.value = "";
}

// Delete last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate result
function calculateResult() {
  try {
    display.value = eval(display.value); // using eval for beginners
  } catch (error) {
    display.value = "Error";
  }
}
