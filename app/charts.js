// Hearth & Ledger — small SVG charts, drawn by hand, no libraries.
// Every chart is plain SVG built from numbers, so it renders the same
// on a desktop and on a phone with no network at all.

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// A donut of spending by category. slices: [{label, value, color}]
export function donut(slices, size = 220) {
  const total = slices.reduce((s, x) => s + x.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  if (total <= 0) {
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="No spending yet"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e4dccb" stroke-width="26"/><text x="${cx}" y="${cy}" text-anchor="middle" font-size="15" fill="#6b7268">No spending yet</text></svg>`;
  }
  let angle = -Math.PI / 2;
  const parts = [];
  for (const s of slices) {
    if (s.value <= 0) continue;
    const frac = s.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    parts.push(
      `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${s.color}"><title>${esc(s.label)}: $${s.value.toFixed(2)}</title></path>`
    );
  }
  const pct = Math.round((slices[0] ? slices[0].value / total : 0) * 100);
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category, total $${total.toFixed(0)}">${parts.join("")}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="700" fill="#233026">$${total.toLocaleString("en-US", { maximumFractionDigits: 0 })}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#6b7268">spent in November</text></svg>`;
}

// Paired bars: income vs spending for six months.
// rows: [{month, income, spent}]
export function trendBars(rows, width = 640, height = 260) {
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.spent)), 1);
  const padL = 56;
  const padB = 28;
  const padT = 12;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const groupW = plotW / rows.length;
  const barW = Math.min(30, (groupW - 18) / 2);
  const parts = [];
  for (let i = 0; i <= 4; i++) {
    const y = padT + (plotH * i) / 4;
    const val = Math.round((max * (4 - i)) / 4);
    parts.push(`<line x1="${padL}" y1="${y}" x2="${width - 12}" y2="${y}" stroke="#e4dccb" stroke-width="1"/><text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6b7268">$${val.toLocaleString("en-US")}</text>`);
  }
  rows.forEach((r, i) => {
    const gx = padL + i * groupW + (groupW - barW * 2 - 8) / 2;
    const hI = (r.income / max) * plotH;
    const hS = (r.spent / max) * plotH;
    const yBase = padT + plotH;
    parts.push(`<rect x="${gx}" y="${(yBase - hI).toFixed(1)}" width="${barW}" height="${hI.toFixed(1)}" rx="3" fill="#2e5d43"><title>${esc(r.month)} income $${r.income.toLocaleString("en-US")}</title></rect>`);
    parts.push(`<rect x="${gx + barW + 8}" y="${(yBase - hS).toFixed(1)}" width="${barW}" height="${hS.toFixed(1)}" rx="3" fill="#c25e3a"><title>${esc(r.month)} spending $${r.spent.toLocaleString("en-US")}</title></rect>`);
    parts.push(`<text x="${gx + barW + 4}" y="${yBase + 18}" text-anchor="middle" font-size="12" fill="#233026">${esc(r.month)}</text>`);
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Income versus spending, June to November 2026">${parts.join("")}</svg>
  <p class="chart-note"><span style="color:#2e5d43">&#9632;</span> Income &nbsp; <span style="color:#c25e3a">&#9632;</span> Spending</p>`;
}

// A thin progress bar for a savings goal, 0–100%.
export function goalBar(saved, target) {
  const pct = Math.min(100, Math.round((saved / target) * 100));
  const over = saved >= target;
  return `<div class="bar-track"><div class="bar-fill${over ? "" : ""}" style="width:${pct}%;background:${over ? "#2e5d43" : "#d9a441"}"></div></div>`;
}
