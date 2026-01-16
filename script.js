let history = [];

function calculate(operator) {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const resultEl = document.getElementById("result");

    if (isNaN(num1) || isNaN(num2)) {
        resultEl.textContent = "Result: Please enter valid numbers";
        return;
    }

    let result;

    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                resultEl.textContent = "Result: Cannot divide by zero";
                return;
            }
            result = num1 / num2;
            break;
    }

    resultEl.textContent = `Result: ${result}`;
    history.push(`${num1} ${operator} ${num2} = ${result}`);
    updateHistory();
}

function updateHistory() {
    const historyList = document.getElementById("historyList");
    historyList.innerHTML = "";

    history.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        historyList.appendChild(li);
    });
}

function toggleHistory() {
    const historyDiv = document.getElementById("history");
    historyDiv.style.display =
        historyDiv.style.display === "none" ? "block" : "none";
}
