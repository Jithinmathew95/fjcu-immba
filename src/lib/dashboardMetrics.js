import { itemStage, lineAmount, money, monthKey } from "./marketplaceApi.js";

export const ORDER_STATUS_GROUPS = [
  { id: "completed", en: "Completed", zh: "已完成", color: "#10243a" },
  { id: "in_progress", en: "Paid / shipping", zh: "已付款／運送中", color: "#c4a35a" },
  { id: "waiting_payment", en: "Waiting for payment", zh: "待付款", color: "#8fa3b8" },
  { id: "cancelled", en: "Cancelled", zh: "已取消", color: "#c47a7a" },
];

const bi = (en, zh) => `<span data-en>${en}</span><span data-zh>${zh}</span>`;

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function monthEnd(key) {
  const [year, month] = key.split("-").map(Number);
  return new Date(year, month, 0, 23, 59, 59, 999);
}

export function trailingMonths(key, count = 6) {
  const [year, month] = key.split("-").map(Number);
  const keys = [];
  for (let i = count - 1; i >= 0; i -= 1) keys.push(monthKey(new Date(year, month - 1 - i, 1)));
  return keys;
}

export function monthName(key, locale) {
  const [year, month] = key.split("-").map(Number);
  if (locale === "zh") return `${year}年${month}月`;
  return new Date(year, month - 1, 1).toLocaleString("en-GB", { month: "long", year: "numeric" });
}

function monthShort(key) {
  const [year, month] = key.split("-").map(Number);
  return { en: new Date(year, month - 1, 1).toLocaleString("en-GB", { month: "short" }), zh: `${month}月` };
}

function orderItems(order) {
  return order.marketplace_order_items || [];
}

export function orderStatus(order) {
  const items = orderItems(order);
  if (order.status === "cancelled") return "cancelled";
  if (order.status === "completed" || (items.length && items.every((item) => itemStage(item) === "completed"))) {
    return "completed";
  }
  if (order.status === "pending_payment" || (items.length && items.every((item) => itemStage(item) === "waiting_payment"))) {
    return "waiting_payment";
  }
  return "in_progress";
}

function orderAmount(order) {
  const total = Number(order.total);
  if (Number.isFinite(total) && total > 0) return total;
  return orderItems(order).reduce((sum, item) => sum + lineAmount(item), 0);
}

function orderStatusDate(order, status) {
  if (status !== "completed") return order.created_at;
  const stamps = orderItems(order)
    .map((item) => item.completed_at)
    .filter(Boolean)
    .sort();
  return stamps[stamps.length - 1] || order.created_at;
}

export function computeDashboard({ orders = [], profiles = [] }, selectedKey) {
  const end = monthEnd(selectedKey);
  const months = trailingMonths(selectedKey);

  const registeredBy = (limit) => profiles.filter((p) => p.created_at && new Date(p.created_at) <= limit).length;
  const registeredUsers = registeredBy(end);
  const newUsers = profiles.filter((p) => monthKey(p.created_at) === selectedKey).length;
  const usersTrend = months.map((key) => ({ key, value: registeredBy(monthEnd(key)) }));

  const dated = orders.map((order) => {
    const status = orderStatus(order);
    return { order, status, key: monthKey(orderStatusDate(order, status)) };
  });
  const inMonth = dated.filter((row) => row.key === selectedKey);
  const statusMix = ORDER_STATUS_GROUPS.map((group) => ({
    ...group,
    value: inMonth.filter((row) => row.status === group.id).length,
  }));
  const completedOrders = statusMix[0].value;

  const completedValue = (key) =>
    dated
      .filter((row) => row.status === "completed" && row.key === key)
      .reduce((sum, row) => sum + orderAmount(row.order), 0);
  const monthlyValue = completedValue(selectedKey);
  const valueTrend = months.map((key) => ({ key, value: completedValue(key) }));

  return { registeredUsers, newUsers, usersTrend, completedOrders, statusMix, monthlyValue, valueTrend };
}

function svgLabel(x, y, en, zh, attrs) {
  return `<text x="${x}" y="${y}" ${attrs}><tspan data-en>${esc(en)}</tspan><tspan data-zh>${esc(zh)}</tspan></text>`;
}

function emptyChart(en, zh) {
  return `<p class="dash-empty">${bi(en, zh)}</p>`;
}

const W = 360;
const H = 220;
const PAD = { l: 44, r: 12, t: 22, b: 32 };

function grid(max) {
  const innerH = H - PAD.t - PAD.b;
  return [0, 0.5, 1]
    .map((part) => {
      const y = PAD.t + innerH - part * innerH;
      return `<line x1="${PAD.l}" y1="${y}" x2="${W - PAD.r}" y2="${y}" stroke="#d7e0e8" />
        <text x="${PAD.l - 6}" y="${y + 4}" text-anchor="end" class="dash-axis">${Math.round(max * part)}</text>`;
    })
    .join("");
}

export function lineChartSvg(rows) {
  const max = Math.max(1, ...rows.map((row) => row.value));
  const innerW = W - PAD.l - PAD.r;
  const innerH = H - PAD.t - PAD.b;
  const step = innerW / Math.max(1, rows.length - 1);
  const points = rows.map((row, i) => ({ ...row, x: PAD.l + i * step, y: PAD.t + innerH - (row.value / max) * innerH }));
  const path = points.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const dots = points
    .map((p) => {
      const label = monthShort(p.key);
      return `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#c4a35a"><title>${p.key}: ${p.value}</title></circle>
        <text x="${p.x}" y="${p.y - 9}" text-anchor="middle" class="dash-value">${p.value}</text>
        ${svgLabel(p.x, H - 10, label.en, label.zh, 'text-anchor="middle" class="dash-axis"')}`;
    })
    .join("");
  return `<svg class="dash-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Registered users over time">${grid(max)}<path d="${path}" fill="none" stroke="#10243a" stroke-width="2.5" />${dots}</svg>`;
}

export function pieChartSvg(rows) {
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  const legend = rows
    .map((row) => `<li><i style="background:${row.color}"></i>${bi(row.en, row.zh)}<b>${row.value}</b></li>`)
    .join("");
  if (!total) {
    return `${emptyChart("No orders in this month.", "本月沒有訂單。")}<ul class="dash-legend">${legend}</ul>`;
  }
  const c = 80;
  const r = 74;
  let angle = -Math.PI / 2;
  const slices = rows
    .filter((row) => row.value > 0)
    .map((row) => {
      const share = row.value / total;
      const title = `<title>${esc(row.en)}: ${row.value} (${Math.round(share * 100)}%)</title>`;
      if (share >= 0.9999) return `<circle cx="${c}" cy="${c}" r="${r}" fill="${row.color}">${title}</circle>`;
      const next = angle + share * Math.PI * 2;
      const p1 = [c + r * Math.cos(angle), c + r * Math.sin(angle)].map((n) => n.toFixed(2));
      const p2 = [c + r * Math.cos(next), c + r * Math.sin(next)].map((n) => n.toFixed(2));
      angle = next;
      return `<path d="M${c} ${c} L${p1.join(" ")} A${r} ${r} 0 ${share > 0.5 ? 1 : 0} 1 ${p2.join(" ")} Z" fill="${row.color}" stroke="#fff" stroke-width="1.5">${title}</path>`;
    })
    .join("");
  return `<div class="dash-pie">
    <svg class="dash-pie-svg" viewBox="0 0 160 160" role="img" aria-label="Orders by status">${slices}</svg>
    <ul class="dash-legend">${legend}</ul>
  </div>`;
}

export function barChartSvg(rows, selectedKey) {
  const max = Math.max(0, ...rows.map((row) => row.value));
  if (!max) return emptyChart("No completed orders in these months.", "這幾個月沒有已完成訂單。");
  const innerW = W - PAD.l - PAD.r;
  const innerH = H - PAD.t - PAD.b;
  const slot = innerW / rows.length;
  const barW = Math.min(36, slot - 12);
  const bars = rows
    .map((row, i) => {
      const h = (row.value / max) * innerH;
      const x = PAD.l + i * slot + (slot - barW) / 2;
      const y = PAD.t + innerH - h;
      const label = monthShort(row.key);
      return `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="3" fill="${row.key === selectedKey ? "#c4a35a" : "#10243a"}"><title>${row.key}: ${money(row.value)}</title></rect>
        ${row.value ? `<text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" class="dash-value">${Math.round(row.value)}</text>` : ""}
        ${svgLabel(x + barW / 2, H - 10, label.en, label.zh, 'text-anchor="middle" class="dash-axis"')}`;
    })
    .join("");
  return `<svg class="dash-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Monthly completed transaction value">${grid(max)}${bars}</svg>`;
}
