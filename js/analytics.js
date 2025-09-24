// Sample data (later replaced by backend API)
const sampleData = [
  {id: 1, area: 50, rainfall: 1200, roofType: 'Concrete', volume: 48000},
  {id: 2, area: 30, rainfall: 1000, roofType: 'Metal', volume: 27000},
  {id: 3, area: 40, rainfall: 1100, roofType: 'Tile', volume: 30800},
  {id: 4, area: 60, rainfall: 900, roofType: 'Concrete', volume: 43200}
];

// Prepare chart data
const labels = sampleData.map(d => `Roof ${d.id}`);
const rainfallData = sampleData.map(d => d.rainfall);
const volumeData = sampleData.map(d => d.volume);

// Create Chart
const ctx = document.getElementById('waterChart').getContext('2d');
const waterChart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: labels,
    datasets: [
      {
        label: 'Rainfall (mm)',
        data: rainfallData,
        backgroundColor: '#3b82f6'
      },
      {
        label: 'Harvestable Water (L)',
        data: volumeData,
        backgroundColor: '#00bcd4'
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Rooftop Rainwater Analytics',
        font: { size: 20, weight: 'bold' },
        color: '#1e3a8a'
      },
      legend: { position: 'top' }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});
