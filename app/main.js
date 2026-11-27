// Hearth & Ledger — the wiring: hash routing, and the buttons and forms
// on each page. The book itself lives in data.js; this file only draws
// pages and writes changes back through it.
import { loadState, saveState, resetState, INCOME_CATEGORIES } from "./data.js";
import { dashboardView, transactionsView, budgetView, goalsView, reportsView } from "./views.js";

const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll(".mainnav a")];

let state = loadState();
let txFilter = { category: "all", kind: "all" };

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, "");
  return hash.split("/")[0] || "";
}

function render() {
  const route = currentRoute();
  navLinks.forEach((a) => a.classList.toggle("active", (a.dataset.route || "") === route));
  if (route === "transactions") app.innerHTML = transactionsView(state, txFilter);
  else if (route === "budget") app.innerHTML = budgetView(state);
  else if (route === "goals") app.innerHTML = goalsView(state);
  else if (route === "reports") app.innerHTML = reportsView(state);
  else app.innerHTML = dashboardView(state);
  window.scrollTo(0, 0);
}

function rerender() {
  saveState(state);
  render();
}

function moneyInput(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : null;
}

app.addEventListener("change", (event) => {
  const target = event.target;
  if (target.matches("[data-filter]")) {
    txFilter[target.dataset.filter] = target.value;
    render();
  }
});

app.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  if (button.dataset.action === "delete-tx") {
    const tx = state.transactions.find((t) => t.id === button.dataset.id);
    if (tx && !window.confirm(`Delete "${tx.note}" (${tx.kind === "income" ? "+" : "−"}$${tx.amount.toFixed(2)}) from the book?`)) return;
    state.transactions = state.transactions.filter((t) => t.id !== button.dataset.id);
    rerender();
  }
  if (button.dataset.action === "save-budget") {
    const input = app.querySelector(`[data-budget-for="${button.dataset.id}"]`);
    const value = input ? moneyInput(input.value) : null;
    const msg = document.getElementById("budget-msg");
    if (value === null || value <= 0) {
      if (msg) msg.textContent = "Enter a monthly amount above $0.";
      return;
    }
    state.budgets[button.dataset.id] = value;
    saveState(state);
    render();
    const after = document.getElementById("budget-msg");
    if (after) after.textContent = "Budget updated.";
  }
});

app.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === "add-tx-form") {
    const date = document.getElementById("tx-date").value;
    const kind = document.getElementById("tx-kind").value;
    const note = document.getElementById("tx-note").value.trim();
    const amount = moneyInput(document.getElementById("tx-amount").value);
    const category = document.getElementById("tx-cat").value;
    const msg = document.getElementById("tx-msg");
    if (!date || !note || amount === null) {
      if (msg) msg.textContent = "Fill in the date, what it was, and an amount above $0.";
      return;
    }
    const cat = kind === "income" && !INCOME_CATEGORIES.includes(category) ? "Other income" : category;
    state.transactions.push({
      id: "u" + Date.now().toString(36),
      date,
      kind,
      category: cat,
      note,
      amount,
    });
    rerender();
    const after = document.getElementById("tx-msg");
    if (after) after.textContent = "Added to the book.";
  }
  if (form.id === "add-goal-form") {
    const goalId = document.getElementById("goal-id").value;
    const amount = moneyInput(document.getElementById("goal-amount").value);
    const msg = document.getElementById("goal-msg");
    const goal = state.goals.find((g) => g.id === goalId);
    if (!goal || amount === null) {
      if (msg) msg.textContent = "Pick a goal and an amount above $0.";
      return;
    }
    goal.saved = Math.round((goal.saved + amount) * 100) / 100;
    rerender();
    const after = document.getElementById("goal-msg");
    if (after) after.textContent = `Added $${amount.toFixed(2)} to ${goal.name}.`;
  }
});

window.addEventListener("hashchange", render);

// A fresh start link for the household: ?fresh=1 clears the saved book.
if (new URLSearchParams(location.search).get("fresh") === "1") {
  state = resetState();
}

render();
