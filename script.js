
let transactions = JSON.parse(
    localStorage.getItem("moneyStepsTransactions")
) || [];

const form = document.getElementById("transaction-form");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const list = document.getElementById("transaction-list");

function updateDashboard() {
    let income = 0;
    let expenses = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expenses += transaction.amount;
        }
    });

    const balance = income - expenses;

    document.getElementById("balance").textContent =
        "$" + balance.toFixed(2);

    document.getElementById("income-total").textContent =
        "$" + income.toFixed(2);

    document.getElementById("expense-total").textContent =
        "$" + expenses.toFixed(2);

    list.innerHTML = "";

    transactions.slice().reverse().forEach((transaction, index) => {
        const item = document.createElement("li");

        const name = document.createElement("span");
        name.textContent = transaction.description;

        const value = document.createElement("span");
        value.textContent =
            (transaction.type === "income" ? "+$" : "-$") +
            transaction.amount.toFixed(2);

        value.style.color =
            transaction.type === "income" ? "green" : "red";

        item.appendChild(name);
        item.appendChild(value);
        list.appendChild(item);
    });

    localStorage.setItem(
        "moneyStepsTransactions",
        JSON.stringify(transactions)
    );
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const transaction = {
        description: description.value.trim(),
        amount: Number(amount.value),
        type: type.value
    };

    if (!transaction.description ||
        !Number.isFinite(transaction.amount) ||
        transaction.amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    transactions.push(transaction);

    form.reset();
    updateDashboard();
});

updateDashboard();
