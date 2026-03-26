let budget = 0;
let totalExpense = 0;

// Add Budget
function addBudget() {
    let input = document.getElementById("budgetInput").value;

    if (input === "" || input <= 0) {
        alert("Enter valid budget");
        return;
    }

    budget = parseInt(input);
    document.getElementById("budgetAmount").innerText = budget;

    updateBalance();
}

// Add Expense
function addExpense() {
    let name = document.getElementById("expenseName").value;
    let amount = document.getElementById("expenseAmount").value;

    if (name === "" || amount === "" || amount <= 0) {
        alert("Enter valid expense");
        return;
    }

    amount = parseInt(amount);
    totalExpense += amount;

    // Create list item
    let li = document.createElement("li");
    li.innerHTML = name + " - ₹" + amount;

    // Delete button
    let delBtn = document.createElement("span");
    delBtn.innerText = " ❌";
    delBtn.className = "delete-btn";

    delBtn.onclick = function () {
        totalExpense -= amount;
        li.remove();
        updateTotal();
        updateBalance();
    };

    li.appendChild(delBtn);
    document.getElementById("expenseList").appendChild(li);

    updateTotal();
    updateBalance();

    // Clear inputs
    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
}

// Update total expense
function updateTotal() {
    document.getElementById("totalExpense").innerText = totalExpense;
}

// Update balance
function updateBalance() {
    let balance = budget - totalExpense;
    document.getElementById("balance").innerText = balance;
}