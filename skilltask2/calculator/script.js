document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const keys = document.querySelector('.calculator-keys');

    function calculate(expression) {
        try {
          
            if (/^[0-9+\-*/.() ]+$/.test(expression)) {
                const result = Function('"use strict";return (' + expression + ')')();
                if (result === Infinity || result === -Infinity) {
                    return 'Error: Division by zero';
                }
                if (isNaN(result)) {
                    return 'Error';
                }
                return result;
            } else {
                return 'Error';
            }
        } catch (e) {
            return 'Error';
        }
    }

    function updateDisplay(value) {
        display.value = value;
    }

    keys.addEventListener('click', (event) => {
        const target = event.target;
        if (!target.matches('button')) return;

        const action = target.dataset.action;
        const value = target.dataset.value;

        if (action === 'number' || action === 'operator') {
            if (display.value === 'Error' || display.value === 'Error: Division by zero') {
                updateDisplay('');
            }
            updateDisplay(display.value + value);
        } else if (action === 'clear') {
            updateDisplay('');
        } else if (action === 'delete') {
            updateDisplay(display.value.slice(0, -1));
        } else if (action === 'calculate') {
            const result = calculate(display.value);
            updateDisplay(result);
        }
    });


    document.addEventListener('keydown', (event) => {
        const allowedKeys = '0123456789+-*/().';
        if (allowedKeys.includes(event.key)) {
            if (display.value === 'Error' || display.value === 'Error: Division by zero') {
                updateDisplay('');
            }
            updateDisplay(display.value + event.key);
        } else if (event.key === 'Enter') {
            event.preventDefault();
            const result = calculate(display.value);
            updateDisplay(result);
        } else if (event.key === 'Backspace') {
            updateDisplay(display.value.slice(0, -1));
        } else if (event.key === 'Escape') {
            updateDisplay('');
        }
    });
});
