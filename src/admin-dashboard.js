import { getProfile, listProfiles } from "./lib/auth.js";
import { currentMonthKey, listBuyerOrders, money, monthKey, watchMarketplaceOrders } from "./lib/marketplaceApi.js";
import { barChartSvg, computeDashboard, lineChartSvg, monthName, pieChartSvg, trailingMonths } from "./lib/dashboardMetrics.js";

const section = document.querySelector("[data-dashboard]");
const monthSelect = document.querySelector("[data-dash-month]");
const statusEl = document.querySelector("[data-dash-status]");
const updatedEl = document.querySelector("[data-dash-updated]");
const el = (name) => document.querySelector(`[data-dash-${name}]`);

let data = { orders: [], profiles: [] };

function esc(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const bi = (en, zh) => `<span data-en>${en}</span><span data-zh>${zh}</span>`;

function setStatus(en, zh, kind = "info") {
  statusEl.innerHTML = en ? bi(esc(en), esc(zh)) : "";
  statusEl.hidden = !en;
  statusEl.classList.toggle("hidden", !en);
  statusEl.dataset.kind = kind;
}

function fillMonths() {
  const selected = monthSelect.value || currentMonthKey();
  const keys = new Set(trailingMonths(currentMonthKey(), 12));
  for (const order of data.orders) {
    const key = monthKey(order.created_at);
    if (key) keys.add(key);
  }
  const options = [...keys].sort().reverse();
  monthSelect.innerHTML = options
    .map((key) => `<option value="${key}">${esc(monthName(key, document.documentElement.lang === "zh" ? "zh" : "en"))}</option>`)
    .join("");
  monthSelect.value = options.includes(selected) ? selected : currentMonthKey();
}

function paint() {
  const key = monthSelect.value || currentMonthKey();
  const m = computeDashboard(data, key);
  const monthEn = esc(monthName(key, "en"));
  const monthZh = esc(monthName(key, "zh"));

  el("users").textContent = m.registeredUsers;
  el("users-note").innerHTML = bi(`${m.newUsers} new in ${monthEn}`, `${monthZh}新增 ${m.newUsers} 位`);
  el("users-chart").innerHTML = lineChartSvg(m.usersTrend);

  el("orders").textContent = m.completedOrders;
  el("orders-note").innerHTML = bi(`Completed in ${monthEn}`, `${monthZh}完成`);
  el("orders-chart").innerHTML = pieChartSvg(m.statusMix);

  el("value").textContent = money(m.monthlyValue);
  el("value-note").innerHTML = bi(`Completed orders in ${monthEn}`, `${monthZh}已完成訂單`);
  el("value-chart").innerHTML = barChartSvg(m.valueTrend, key);
}

async function load() {
  const [orders, profiles] = await Promise.all([listBuyerOrders(), listProfiles()]);
  data = { orders, profiles };
  fillMonths();
  updatedEl.textContent = new Date().toLocaleTimeString("en-GB", { hour12: false });
  paint();
}

async function start() {
  if (!section) return;
  const profile = await getProfile().catch(() => null);
  if (profile?.role !== "super_admin") return;

  section.hidden = false;
  section.classList.remove("hidden");
  fillMonths();
  monthSelect.addEventListener("change", paint);
  new MutationObserver(fillMonths).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  try {
    await load();
    watchMarketplaceOrders(() => {
      load().catch(() => {});
    });
  } catch (err) {
    setStatus(err.message || "Could not load dashboard data.", "無法載入儀表板資料。", "error");
  }
}

start();
