let display = document.getElementById('display');
let currentInput = '';

function appendCharacter(char) {
    if (currentInput === '0' && char !== '.') {
        currentInput = '';
    }
    currentInput += char;
    updateDisplay();
}

function updateDisplay() {
    display.textContent = currentInput || '0';
}

function clearDisplay() {
    currentInput = '';
    updateDisplay();
}

function calculateResult() {
    try {
        let result = eval(currentInput);
        currentInput = result.toString();
        updateDisplay();
    } catch (error) {
        currentInput = 'Error';
        updateDisplay();
        currentInput = '';
    }
}
