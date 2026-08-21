// ดึง HTML Elements
const form = document.getElementById("budgetform");
const itemInput = document.getElementById("item");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");
const typeSelect = document.getElementById("select");

const totalIncomeEl = document.getElementById("total-income");
const totalExpenseEl = document.getElementById("total-expense");
const balanceEl = document.getElementById("balance");
const transactionList = document.getElementById("transaction-list");

// Array เก็บข้อมูล
let transactions = [];

// ฟังก์ชันแสดงรายการทั้งหมด
function renderTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML = "<li>ยังไม่มีข้อมูลรายการ</li>";
        return;
    }

    transactions.forEach(function (transaction) {
        const listItem = document.createElement("li");
        const typeClass = transaction.type === "รายรับ" ? "income" : "expense";
        
        listItem.innerHTML = `
            <span>[${transaction.date}] ${transaction.title} - <span class="${typeClass}">${transaction.amount.toLocaleString()} บาท (${transaction.type})</span></span>
            <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">ลบ</button>
        `;

        transactionList.appendChild(listItem);
    });
}

// ฟังก์ชันคำนวณยอดรวม
function updateSummary() {
    const totalIncome = transactions
        .filter(t => t.type === "รายรับ")
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
        .filter(t => t.type === "รายจ่าย")
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpense;

    totalIncomeEl.textContent = totalIncome.toLocaleString();
    totalExpenseEl.textContent = totalExpense.toLocaleString();
    balanceEl.textContent = balance.toLocaleString();
}

// ฟังก์ชันลบรายการ
function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    renderTransactions();
    updateSummary();
}

// เหตุการณ์เมื่อกดปุ่ม Submit ฟอร์ม
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = itemInput.value.trim();
    const amount = Number(amountInput.value);
    const date = dateInput.value;
    const type = typeSelect.value;

    if (!title || amount <= 0 || !date || !type) {
        alert("กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง");
        return;
    }

    const newTransaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        date: date,
        type: type
    };

    transactions.push(newTransaction);

    renderTransactions();
    updateSummary();

    form.reset();
});

// เรียกทำงานเมื่อโหลดหน้าเว็บครั้งแรก
renderTransactions();
updateSummary();