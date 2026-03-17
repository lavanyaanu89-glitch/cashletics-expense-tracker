console.log("JS Loaded ✅");

let selectedCategory = "";
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// NAVIGATION
function showSection(id) {
    document.getElementById("home").classList.add("hidden");
    document.getElementById("enter").classList.add("hidden");
    document.getElementById("track").classList.add("hidden");

    document.getElementById(id).classList.remove("hidden");

    if (id === "track") displayExpenses(expenses);
}

function goHome() {
    document.getElementById("home").classList.remove("hidden");
    document.getElementById("enter").classList.add("hidden");
    document.getElementById("track").classList.add("hidden");
}

// CATEGORY
function selectCategory(el, category) {
    document.querySelectorAll(".categories div").forEach(c => c.classList.remove("selected"));
    el.classList.add("selected");
    selectedCategory = category;
}

// SAVE
function saveExpense() {
    let amount = document.getElementById("amount").value;
    let date = document.getElementById("date").value;

    if (!amount || !selectedCategory || !date) {
        alert("Fill all fields");
        return;
    }

    let expense = {
        amount: parseInt(amount),
        category: selectedCategory,
        date: date
    };

    expenses.push(expense);
    localStorage.setItem("expenses", JSON.stringify(expenses));

    document.getElementById("amount").value = "";
    document.getElementById("date").value = "";
    selectedCategory = "";
    document.querySelectorAll(".categories div").forEach(c => c.classList.remove("selected"));

    alert("Saved ✅");
}

// DISPLAY
function displayExpenses(list) {
    let container = document.getElementById("expenseList");
    let total = 0;
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>No expenses found</p>";
        document.getElementById("total").innerText = "Total: ₹0";
        return;
    }

    list.forEach((exp, index) => {
        total += exp.amount;

        let div = document.createElement("div");
        div.className = "expense-card";
        div.innerHTML = `
            <span>${exp.category}</span>
            <span>₹${exp.amount}</span>
            <span>${exp.date}</span>
            <button onclick="deleteExpense(${index})">❌</button>
        `;
        container.appendChild(div);
    });

    document.getElementById("total").innerText = "Total: ₹" + total;
}

// DELETE
function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses(expenses);
}

// FILTER CATEGORY
function filterExpenses(category) {
    if (category === "All") {
        displayExpenses(expenses);
    } else {
        let filtered = expenses.filter(e => e.category === category);
        displayExpenses(filtered);
    }
}

// FILTER DATE
function filterByDate() {
    let selectedDate = document.getElementById("filterDate").value;

    if (!selectedDate) {
        alert("Select date");
        return;
    }

    let filtered = expenses.filter(e => e.date === selectedDate);
    displayExpenses(filtered);
}