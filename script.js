let expenses = [];
let totalSpending = 0;

const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const categoryInput = document.getElementById("expense-category");
const addBtn = document.getElementById("add-expense");

const expenseList = document.getElementById("expense-list");
const totalDisplay = document.getElementById("total");
const highestDisplay = document.getElementById("highest");
const insightDisplay = document.getElementById("insight");

addBtn.addEventListener("click", function() {

    const name = nameInput.value;
    const amount = parseFloat(amountInput.value);
    const category = categoryInput.value;

    if(name === "" || isNaN(amount) || amount <= 0) {
        alert("Please enter valid expense details.");
        return;
    }

    const expense = {
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    totalSpending += amount;

    renderExpenses();
    calculateInsights();

    nameInput.value = "";
    amountInput.value = "";
});

function renderExpenses() {

    expenseList.innerHTML = "";

    expenses.forEach(function(exp, index) {

        const li = document.createElement("li");
        li.innerHTML = exp.name + " - Rs " + exp.amount + " (" + exp.category + ")";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", function() {
            totalSpending -= exp.amount;
            expenses.splice(index, 1);
            renderExpenses();
            calculateInsights();
        });

        li.appendChild(deleteBtn);
        expenseList.appendChild(li);
    });

    totalDisplay.textContent = totalSpending;
}

function calculateInsights() {

    if(expenses.length === 0) {
        highestDisplay.textContent = "None";
        insightDisplay.textContent = "";
        return;
    }

    let categoryTotals = {};

    expenses.forEach(function(exp) {
        if(!categoryTotals[exp.category]) {
            categoryTotals[exp.category] = 0;
        }
        categoryTotals[exp.category] += exp.amount;
    });

    let highestCategory = "";
    let highestAmount = 0;

    for(let category in categoryTotals) {
        if(categoryTotals[category] > highestAmount) {
            highestAmount = categoryTotals[category];
            highestCategory = category;
        }
    }

    highestDisplay.textContent = highestCategory;

    if(totalSpending > 5000) {
        insightDisplay.textContent = "Warning: You are spending a lot this month!";
        insightDisplay.style.color = "red";
    } else {
        insightDisplay.textContent = "Your spending is under control.";
        insightDisplay.style.color = "green";
    }
}
