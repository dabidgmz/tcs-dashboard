/* =========================================================
   Renderer — KPIs, sparklines, line chart, side tables
   ========================================================= */

const D = window.__DATA__;

const fmtCompact = (n) => {
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 1e9) return (n / 1e9).toFixed(1) + 'B';
  if (abs >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (abs >= 1e3) return (n / 1e3).toFixed(1) + 'K';
  return n.toFixed(0);
};
const fmtMoney = (n) => '$' + fmtCompact(n);

// SVG-triangle delta. value=number → adds % suffix; null → returns "-"
function deltaCell(value, suffix = '%') {
  if (value === null || value === undefined) {
    return '<span class="dash">-</span>';
  }
  const up = value >= 0;
  const cls = up ? 'up' : 'down';
  const sym = up ? 'i-tri-up' : 'i-tri-down';
  return `<span class="delta ${cls}">
    ${Math.abs(value).toFixed(1)}${suffix}
    <svg><use href="#${sym}"/></svg>
  </span>`;
}

// Free-form delta used by KPI cards (text already formatted)
function deltaText(text, up) {
  const cls = up ? 'up' : 'down';
  const sym = up ? 'i-tri-up' : 'i-tri-down';
  return `<span class="kpi-delta ${cls}">
    <svg><use href="#${sym}"/></svg>
    ${text}
  </span>`;
}

// ---------- KPI cards ----------
function renderKpis() {
  const grid = document.getElementById('kpiGrid');
  D.KPIS.forEach((k) => {
    const card = document.createElement('div');
    card.className = 'kpi-card';
    card.innerHTML = `
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-value">${k.value}</div>
      ${deltaText(k.delta, k.up)}
      <div class="kpi-spark"><canvas></canvas></div>
    `;
    grid.appendChild(card);

    const ctx = card.querySelector('canvas').getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 60);
    grad.addColorStop(0, 'rgba(111, 79, 191, 0.40)');
    grad.addColorStop(1, 'rgba(111, 79, 191, 0)');

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: k.spark.map((_, i) => i),
        datasets: [{
          data: k.spark,
          borderColor: '#6f4fbf',
          backgroundColor: grad,
          borderWidth: 1.4,
          tension: 0.32,
          fill: true,
          pointRadius: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } },
        elements: { line: { borderJoinStyle: 'round' } },
      },
    });
  });
}

// ---------- Trend line chart ----------
function renderTrendChart() {
  const ctx = document.getElementById('trendChart').getContext('2d');

  const legend = document.getElementById('chartLegend');
  legend.innerHTML = D.CHANNELS.map(c => `
    <span class="legend-item">
      <span class="legend-swatch" style="background:${c.color}"></span>
      ${c.name}
    </span>`).join('');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: D.MONTHS,
      datasets: D.CHANNELS.map(c => ({
        label: c.name,
        data: c.monthly,
        borderColor: c.color,
        backgroundColor: c.color + '22',
        borderWidth: 2.2,
        tension: 0.32,
        pointRadius: 0,
        pointHoverRadius: 5,
        fill: false,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#2a1f3d',
          padding: 10,
          callbacks: {
            label: (ctx) => `${ctx.dataset.label}: ${fmtMoney(ctx.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: '#8a7da3',
            font: { size: 11 },
            // Show every other label as in the screenshot's two-row alternation
            callback: function (val, idx) {
              const lbl = this.getLabelForValue(val);
              return idx % 2 === 0 ? lbl : '\n' + lbl;
            },
          },
        },
        y: {
          grid: { color: '#eee5f5', drawTicks: false },
          border: { display: false },
          ticks: {
            color: '#8a7da3',
            font: { size: 11 },
            padding: 8,
            callback: (v) => fmtMoney(v),
            stepSize: 2.5e6,
          },
          min: 0,
          max: 15e6,
        },
      },
    },
  });
}

// ---------- Side tables (all use Channel | Impressions | %Δ | CTR | %Δ) ----------
function renderTable(tableId, rows, firstColLabel, nameKey) {
  const t = document.getElementById(tableId);
  t.innerHTML = `
    <thead>
      <tr>
        <th>${firstColLabel}</th>
        <th class="num hl-head">Impressions</th>
        <th class="num">% Δ</th>
        <th class="num hl-head">CTR</th>
        <th class="num">% Δ</th>
      </tr>
    </thead>
    <tbody>
      ${rows.map(r => `
        <tr>
          <td class="name" title="${r[nameKey]}">${r[nameKey]}</td>
          <td class="num hl">${fmtCompact(r.impressions)}</td>
          <td class="num">${deltaCell(r.deltaImp)}</td>
          <td class="num hl">${r.ctr.toFixed(2)}%</td>
          <td class="num">${deltaCell(r.deltaCtr)}</td>
        </tr>`).join('')}
    </tbody>`;
}

function renderChannelTable()  { renderTable('channelTable',  D.CHANNEL_TABLE,  'Channel',  'channel'); }
function renderSourceTable()   { renderTable('sourceTable',   D.SOURCE_TABLE,   'Source',   'source'); }
function renderCampaignTable() { renderTable('campaignTable', D.CAMPAIGN_TABLE, 'Campaign', 'name'); }

// ---------- Boot ----------
document.addEventListener('DOMContentLoaded', () => {
  Chart.defaults.font.family =
    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  Chart.defaults.color = '#7c6e92';

  renderKpis();
  renderTrendChart();
  renderChannelTable();
  renderSourceTable();
  renderCampaignTable();
});
