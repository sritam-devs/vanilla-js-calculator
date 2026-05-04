const output = document.getElementById("output");
const history = document.getElementById("history");
const buttons = document.querySelectorAll("button");

let currentInput = "";
let lastResult = "";

function updateDisplay(value) {
    output.value = value || "0";
}

function calculateExpression(expr) {
    try {
        let result = eval(expr);
        if (!isFinite(result)) throw "Error";
        return result;
    } catch {
        return "Error";
    }
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value) {
            currentInput += value;
            updateDisplay(currentInput);
        }

        if (action === "clear") {
            currentInput = "";
            history.textContent = "";
            updateDisplay("0");
        }

        if (action === "delete") {
            currentInput = currentInput.slice(0, -1);
            updateDisplay(currentInput);
        }

        if (action === "calculate") {
            history.textContent = currentInput;
            const result = calculateExpression(currentInput);
            updateDisplay(result);
            currentInput = result.toString();
        }
    });
});


//  Keyboard Support
document.addEventListener("keydown", (e) => {
    const key = e.key;

    if (!isNaN(key) || "+-*/.%".includes(key)) {
        currentInput += key;
        updateDisplay(currentInput);
    }

    if (key === "Enter") {
        history.textContent = currentInput;
        const result = calculateExpression(currentInput);
        updateDisplay(result);
        currentInput = result.toString();
    }

    if (key === "Backspace") {
        currentInput = currentInput.slice(0, -1);
        updateDisplay(currentInput);
    }

    if (key === "Escape") {
        currentInput = "";
        history.textContent = "";
        updateDisplay("0");
    }
});
