let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

const form = document.getElementById('transactionForm');
const list = document.getElementById('transactionList');
const monthFilter = document.getElementById('monthFilter');
const exportBtn = document.getElementById('exportBtn');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = form.title.value.trim();
  const amount = parseFloat(form.amount.value);
  const date = form.date.value;
  const category = form.category.value;

  if (!title || isNaN(amount) || !date) return;

  transactions.push({ title, amount, date, category });
  localStorage.setItem('transactions', JSON.stringify(transactions));
  form.reset();
  render();
});

monthFilter.addEventListener('change', render);

exportBtn.addEventListener('click', () => {
  const csv = transactions.map(t => `${t.title},${t.amount},${t.date},${t.category}`).join('\n');
  const blob = new Blob([`Title,Amount,Date,Category\n${csv}`], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = 'transactions.csv';
  a.click();
});

function render() {
  const filter = monthFilter.value;
  const filtered = filter
    ? transactions.filter(t => t.date.startsWith(filter))
    : transactions;

  list.innerHTML = filtered.map(t => `
    <div class="transaction">
      <strong>${t.title}</strong> - $${t.amount} on ${t.date} [${t.category}]
    </div>
  `).join('');

  renderCharts(filtered);
}

render();
