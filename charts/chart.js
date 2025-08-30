let categoryChart, flowChart;

function renderCharts(data) {
  const categories = {};
  const dailyFlow = {};

  data.forEach(({ amount, date, category }) => {
    categories[category] = (categories[category] || 0) + amount;

    const day = date.slice(0, 10);
    dailyFlow[day] = (dailyFlow[day] || 0) + amount;
  });

  // Destroy old charts
  if (categoryChart) categoryChart.destroy();
  if (flowChart) flowChart.destroy();

  const ctx1 = document.getElementById('categoryChart');
  categoryChart = new Chart(ctx1, {
    type: 'pie',
    data: {
      labels: Object.keys(categories),
      datasets: [{
        data: Object.values(categories),
        backgroundColor: ['#4caf50', '#f44336', '#2196f3', '#ff9800', '#9c27b0']
      }]
    }
  });

  const ctx2 = document.getElementById('flowChart');
  const sortedDates = Object.keys(dailyFlow).sort();
  flowChart = new Chart(ctx2, {
    type: 'line',
    data: {
      labels: sortedDates,
      datasets: [{
        label: 'Net Cash Flow',
        data: sortedDates.map(d => dailyFlow[d]),
        fill: false,
        borderColor: '#333',
        tension: 0.3
      }]
    }
  });
}
