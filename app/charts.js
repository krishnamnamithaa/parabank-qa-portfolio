// ApexBank Custom SVG Charting Engine

function renderBarChart(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const data = [
    { month: 'Jan', income: 4500, expense: 2100 },
    { month: 'Feb', income: 4800, expense: 2300 },
    { month: 'Mar', income: 5200, expense: 3100 },
    { month: 'Apr', income: 4900, expense: 2400 },
    { month: 'May', income: 5500, expense: 2800 },
    { month: 'Jun', income: 5800, expense: 3200 },
    { month: 'Jul', income: 6200, expense: 2950 }
  ];

  const svgWidth = 500;
  const svgHeight = 220;
  const padding = 30;
  const chartWidth = svgWidth - padding * 2;
  const chartHeight = svgHeight - padding * 2;

  const maxVal = 7000;
  const barGroupWidth = chartWidth / data.length;
  const barWidth = 14;

  let barsSvg = '';
  data.forEach((d, i) => {
    const x = padding + i * barGroupWidth + (barGroupWidth - barWidth * 2 - 4) / 2;
    const incHeight = (d.income / maxVal) * chartHeight;
    const expHeight = (d.expense / maxVal) * chartHeight;

    const incY = svgHeight - padding - incHeight;
    const expY = svgHeight - padding - expHeight;

    barsSvg += `
      <!-- Income Bar -->
      <rect x="${x}" y="${incY}" width="${barWidth}" height="${incHeight}" rx="4" fill="#10b981" />
      <!-- Expense Bar -->
      <rect x="${x + barWidth + 4}" y="${expY}" width="${barWidth}" height="${expHeight}" rx="4" fill="#ef4444" />
      <!-- X Label -->
      <text x="${x + barWidth}" y="${svgHeight - 8}" font-size="11" fill="var(--text-sub)" text-anchor="middle">${d.month}</text>
    `;
  });

  container.innerHTML = `
    <svg viewBox="0 0 ${svgWidth} ${svgHeight}" width="100%" height="100%">
      <!-- Grid lines -->
      <line x1="${padding}" y1="${padding}" x2="${svgWidth - padding}" y2="${padding}" stroke="var(--border-color)" stroke-dasharray="4" />
      <line x1="${padding}" y1="${padding + chartHeight / 2}" x2="${svgWidth - padding}" y2="${padding + chartHeight / 2}" stroke="var(--border-color)" stroke-dasharray="4" />
      <line x1="${padding}" y1="${svgHeight - padding}" x2="${svgWidth - padding}" y2="${svgHeight - padding}" stroke="var(--border-color)" />
      ${barsSvg}
    </svg>
  `;
}

function renderPieChart(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const categories = [
    { label: 'Bills & Utilities', percent: 35, color: '#6366f1' },
    { label: 'Shopping', percent: 25, color: '#38bdf8' },
    { label: 'Food & Dining', percent: 20, color: '#f59e0b' },
    { label: 'Transfers', percent: 20, color: '#10b981' }
  ];

  let legendHtml = '';
  categories.forEach(c => {
    legendHtml += `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.4rem; font-size:0.85rem;">
        <span style="display:flex; align-items:center; gap:0.5rem; color:var(--text-sub);">
          <span style="width:10px; height:10px; border-radius:50%; background:${c.color};"></span>
          ${c.label}
        </span>
        <strong style="color:var(--text-main);">${c.percent}%</strong>
      </div>
    `;
  });

  container.innerHTML = `
    <div style="display:grid; grid-template-columns: 1fr 1.2fr; gap:1rem; align-items:center; height:100%;">
      <svg viewBox="0 0 100 100" width="140" height="140" style="margin:auto;">
        <circle cx="50" cy="50" r="38" fill="transparent" stroke="#6366f1" stroke-width="16" stroke-dasharray="83.5 155.5" stroke-dashoffset="0" />
        <circle cx="50" cy="50" r="38" fill="transparent" stroke="#38bdf8" stroke-width="16" stroke-dasharray="59.6 179.4" stroke-dashoffset="-83.5" />
        <circle cx="50" cy="50" r="38" fill="transparent" stroke="#f59e0b" stroke-width="16" stroke-dasharray="47.7 191.3" stroke-dashoffset="-143.1" />
        <circle cx="50" cy="50" r="38" fill="transparent" stroke="#10b981" stroke-width="16" stroke-dasharray="47.7 191.3" stroke-dashoffset="-190.8" />
      </svg>
      <div>${legendHtml}</div>
    </div>
  `;
}
