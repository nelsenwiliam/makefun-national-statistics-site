// Charts for NusaStat: small SVG line and bar charts, drawn from the data in data.js.
// No library, no network. Each function returns an SVG string; views.js places it.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(max) {
  const p = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

function niceMin(min) {
  if (min >= 0) return 0;
  const p = Math.pow(10, Math.floor(Math.log10(-min)));
  const n = -min / p;
  return -(n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

// A line chart. labels: x-axis labels, values: numbers, opts: {unit, decimals, color, height}.
export function lineChart(labels, values, opts = {}) {
  const w = 720, h = opts.height || 260, padL = 52, padR = 16, padT = 14, padB = 30;
  const color = opts.color || '#0f766e';
  const decimals = opts.decimals ?? 1;
  const min = niceMin(Math.min(...values));
  const max = niceMax(Math.max(...values));
  const x = (i) => padL + (i * (w - padL - padR)) / (labels.length - 1);
  const y = (v) => padT + ((max - v) * (h - padT - padB)) / (max - min);
  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const v = min + (max - min) * f;
    return `<line x1="${padL}" y1="${y(v)}" x2="${w - padR}" y2="${y(v)}" stroke="#e2e8f0" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmt(v, decimals)}${opts.unit || ''}</text>`;
  }).join('');
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dots = values.map((v, i) =>
    `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2">` +
    `<title>${esc(labels[i])}: ${fmt(v, decimals)}${opts.unit || ''}</title></circle>`).join('');
  const xlabels = labels.map((l, i) =>
    `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#64748b">${esc(l)}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart" preserveAspectRatio="xMidYMid meet">` +
    `${grid}<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${xlabels}</svg>`;
}

// A vertical bar chart. labels, values, opts: {unit, decimals, color, height}.
export function barChart(labels, values, opts = {}) {
  const w = 720, h = opts.height || 260, padL = 52, padR = 16, padT = 14, padB = 30;
  const color = opts.color || '#0f766e';
  const decimals = opts.decimals ?? 1;
  const min = niceMin(Math.min(0, ...values));
  const max = niceMax(Math.max(...values));
  const slot = (w - padL - padR) / labels.length;
  const bw = Math.min(46, slot * 0.62);
  const y = (v) => padT + ((max - v) * (h - padT - padB)) / (max - min);
  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const v = min + (max - min) * f;
    return `<line x1="${padL}" y1="${y(v)}" x2="${w - padR}" y2="${y(v)}" stroke="#e2e8f0" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmt(v, decimals)}${opts.unit || ''}</text>`;
  }).join('');
  const bars = values.map((v, i) => {
    const bx = padL + i * slot + (slot - bw) / 2;
    const by = y(Math.max(v, 0));
    const bh = Math.abs(y(v) - y(0));
    return `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(bh, 1).toFixed(1)}" rx="3" fill="${v < 0 ? '#b91c1c' : color}">` +
      `<title>${esc(labels[i])}: ${fmt(v, decimals)}${opts.unit || ''}</title></rect>` +
      `<text x="${(bx + bw / 2).toFixed(1)}" y="${(by - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="#334155">${fmt(v, decimals)}</text>`;
  }).join('');
  const xlabels = labels.map((l, i) =>
    `<text x="${(padL + i * slot + slot / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#64748b">${esc(l)}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart" preserveAspectRatio="xMidYMid meet">` +
    `${grid}${bars}${xlabels}</svg>`;
}

// Horizontal bars for ranked lists (sectors, destinations, groups). rows: {name, value}.
export function hbars(rows, opts = {}) {
  const unit = opts.unit || '';
  const decimals = opts.decimals ?? 1;
  const max = Math.max(...rows.map((r) => r.value));
  const color = opts.color || '#0f766e';
  const items = rows.map((r) => {
    const pct = Math.max((r.value / max) * 100, 1.5);
    return `<div class="hbar-row"><span class="hbar-label">${esc(r.name)}</span>` +
      `<span class="hbar-track"><span class="hbar-fill" style="width:${pct.toFixed(1)}%;background:${color}"></span></span>` +
      `<span class="hbar-value">${fmt(r.value, decimals)}${unit}</span></div>`;
  }).join('');
  return `<div class="hbars">${items}</div>`;
}

function fmt(v, decimals) {
  return Number(v).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
