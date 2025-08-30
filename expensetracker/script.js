const STORAGE_KEY = 'expenses';

const expenseForm = document.getElementById('expenseForm');
const titleInput = document.getElementById('title');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const expenseList = document.getElementById('expenseList');

let expenses = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function saveExpenses() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function renderExpenses() {
  expenseList.innerHTML = '';

  expenses.forEach((expense, index) => {
    const row = document.createElement('tr');
    
    row.innerHTML = `
      <td>${expense.title}</td>
      <td>$${expense.amount}</td>
      <td>${expense.category}</td>
      <td>
        <button class="edit" onclick="editExpense(${index})">✏️</button>
        <button class="delete" onclick="deleteExpense(${index})">🗑️</button>
      </td>
    `;

    expenseList.appendChild(row);
  });
}

function addExpense(title, amount, category) {
  expenses.push({ title, amount: parseFloat(amount), category });
  saveExpenses();
  renderExpenses();
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  saveExpenses();
  renderExpenses();
}

function editExpense(index) {
  const expense = expenses[index];
  titleInput.value = expense.title;
  amountInput.value = expense.amount;
  categoryInput.value = expense.category;

  expenses.splice(index, 1);
  saveExpenses();
  renderExpenses();
}

// Event: Form submit
expenseForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const title = titleInput.value.trim();
  const amount = amountInput.value.trim();
  const category = categoryInput.value;

  if (!title || !amount || isNaN(amount)) {
    alert("Please enter valid values.");
    return;
  }

  addExpense(title, amount, category);
  expenseForm.reset();
});

renderExpenses();

window.deleteExpense = deleteExpense;
window.editExpense = editExpense;
