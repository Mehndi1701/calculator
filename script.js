document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.buttons button');

    let currentInput = '0';
    let operator = null;
    let previousInput = null;
    let resetDisplay = false;

    const updateDisplay = (value) => {
        display.textContent = value;
    };

    const handleNumberClick = (number) => {
        if (resetDisplay) {
            currentInput = number;
            resetDisplay = false;
        } else {
            currentInput = currentInput === '0' ? number : currentInput + number;
        }
        updateDisplay(currentInput);
    };

    const handleDecimalClick = () => {
        if (resetDisplay) {
            currentInput = '0.';
            resetDisplay = false;
        } else if (!currentInput.includes('.')) {
            currentInput += '.';
        }
        updateDisplay(currentInput);
    };

    const handleOperatorClick = (nextOperator) => {
        if (operator && !resetDisplay) {
            calculate();
            previousInput = currentInput;
        } else {
            previousInput = currentInput;
        }
        operator = nextOperator;
        resetDisplay = true;
    };

    const handleEqualsClick = () => {
        if (operator && previousInput !== null) {
            calculate();
            operator = null;
            previousInput = null;
            resetDisplay = true;
        }
    };

    const handleClearClick = () => {
        currentInput = '0';
        operator = null;
        previousInput = null;
        resetDisplay = false;
        updateDisplay(currentInput);
    };

    const calculate = () => {
        let result;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);

        if (isNaN(prev) || isNaN(current)) return;

        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                result = prev / current;
                break;
            default:
                return;
        }
        currentInput = result.toString();
        updateDisplay(currentInput);
    };

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const buttonText = button.textContent;

            if (button.classList.contains('operator')) {
                handleOperatorClick(buttonText);
            } else if (button.classList.contains('equals')) {
                handleEqualsClick();
            } else if (button.classList.contains('clear')) {
                handleClearClick();
            } else if (button.classList.contains('decimal')) {
                handleDecimalClick();
            } else {
                handleNumberClick(buttonText);
            }
        });
    });

    updateDisplay(currentInput);
});
