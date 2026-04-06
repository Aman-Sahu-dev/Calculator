let currentOperand = '';
let previousOperand = '';
let operation = undefined;
let sessionId = null;

const resultDisplay = document.getElementById('result');
const expressionDisplay = document.getElementById('expression');
const historyList = document.getElementById('history-list');
const sessionBadge = document.getElementById('session-id-display');
const buttons = document.querySelectorAll('.btn');

// Initialize app by getting a session
async function initSession() {
    try {
        const response = await fetch('/calculator/session', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const data = await response.json();
        sessionId = data.id;
        sessionBadge.textContent = `Session: #${sessionId}`;
    } catch (error) {
        console.error("Failed to initialize session. Using fallback.", error);
        // Fallback for UI testing
        sessionId = Math.floor(Math.random() * 1000);
        sessionBadge.textContent = `Session: #${sessionId} (Offline)`;
    }
}

initSession();

// Button click handlers
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const isOperator = button.classList.contains('btn-operator');
        const action = button.dataset.action;
        const val = button.dataset.val;

        // Visual feedback
        button.style.transform = 'scale(0.95)';
        setTimeout(() => button.style.transform = '', 100);

        if (button.classList.contains('btn-number')) {
            appendNumber(val);
            updateDisplay();
        } else if (isOperator) {
            chooseOperation(val);
            updateDisplay();
        } else if (action === 'calculate') {
            compute();
        } else if (action === 'clear') {
            clear();
            updateDisplay();
        } else if (action === 'delete') {
            deleteNumber();
            updateDisplay();
        }
    });
});

function clear() {
    currentOperand = '';
    previousOperand = '';
    operation = undefined;
    resultDisplay.textContent = '0';
    expressionDisplay.textContent = '';
}

function deleteNumber() {
    currentOperand = currentOperand.toString().slice(0, -1);
}

function appendNumber(number) {
    if (number === '.' && currentOperand.includes('.')) return;
    currentOperand = currentOperand.toString() + number.toString();
}

function chooseOperation(op) {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        // chain operations locally or wait for backend? Usually we allow chaining but let's keep it simple
        return; 
        // to fully compute we would call compute() but it's async now. For simple calculator, wait for equals.
    }
    operation = op;
    previousOperand = currentOperand;
    currentOperand = '';
}

async function compute() {
    if (previousOperand === '' || currentOperand === '' || !operation || !sessionId) return;
    
    // We visually show loading or something
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    
    // Set expression display immediately
    expressionDisplay.textContent = `${prev} ${operation} ${current} =`;
    resultDisplay.textContent = '...';

    const reqBody = {
        n1: prev,
        n2: current,
        operator: operation
    };

    try {
        const response = await fetch(`/calculator/calculate/${sessionId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(reqBody)
        });
        
        if (!response.ok) throw new Error("Calculation failed");
        
        const data = await response.json();
        
        // Output from server (Calculation object)
        // {"id": 1, "expression": "10.0 + 5.0", "result": 15.0}
        
        currentOperand = data.result.toString();
        operation = undefined;
        previousOperand = '';
        
        updateDisplay();
        addHistoryToUI(data.expression, data.result);
        
    } catch (error) {
        console.error(error);
        resultDisplay.textContent = 'Error';
        setTimeout(() => clear(), 1500);
    }
}

function updateDisplay() {
    if (!operation && !previousOperand && currentOperand === '') {
        resultDisplay.textContent = '0';
        expressionDisplay.textContent = '';
        return;
    }
    
    resultDisplay.textContent = currentOperand === '' ? (previousOperand || '0') : currentOperand;
    
    if (operation != null) {
        expressionDisplay.textContent = `${previousOperand} ${operation}`;
    } else {
        expressionDisplay.textContent = '';
    }
}

function addHistoryToUI(expression, result) {
    const li = document.createElement('li');
    li.className = 'history-item';
    
    li.innerHTML = `
        <div class="history-expr">${expression}</div>
        <div class="history-res">${result}</div>
    `;
    
    // Add to top of list
    historyList.prepend(li);
}
