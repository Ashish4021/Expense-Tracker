
const form = document.querySelector("#transaction-form");
const transactionName = document.getElementById("name");
const amount = document.getElementById("amount");
const transactionType = document.getElementById("type");
const transactionList = document.getElementById("transaction-list");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const balance = document.getElementById("balance");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];



function displayTransactions() {
    transactionList.innerHTML = "";

    transactions.forEach(function (transaction) {
        const li = document.createElement("li");
        const span = document.createElement("span");

        span.textContent = `${transaction.name} - ₹${transaction.amount}`;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";

        deleteBtn.addEventListener("click", function () {
            transactions = transactions.filter(function (item) {
                return item.id !== transaction.id;
            });

            localStorage.setItem("transactions", JSON.stringify(transactions));
            displayTransactions();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);

        transactionList.appendChild(li);
    });
}



function updateBalance() {
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function (transaction) {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else if (transaction.type === "expense") {
            totalExpense += transaction.amount;
        }
    });

    const totalBalance = totalIncome - totalExpense;

    income.textContent = `₹${totalIncome}`;
    expense.textContent = `₹${totalExpense}`;
    balance.textContent = `₹${totalBalance}`;
}



form.addEventListener("submit", function (event) {
    event.preventDefault();

    const transactionNameValue = transactionName.value.trim();
    const amountValue = Number(amount.value);
    const transactionTypeValue = transactionType.value;

    if (transactionNameValue === "") {
        alert("Please enter transaction name!");
        return;
    }

    if (amount.value.trim() === "") {
        alert("Please enter an amount!");
        return;
    }

    if (amountValue <= 0) {
        alert("Invalid amount!");
        return;
    }

    if (transactionTypeValue === "") {
        alert("Please select transaction type");
        return;
    }

    const transaction = {
        id: Date.now(),
        name: transactionNameValue,
        amount: amountValue,
        type: transactionTypeValue
    };

    transactions.push(transaction);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    displayTransactions();
    updateBalance();

    form.reset();
});



displayTransactions();
updateBalance();
