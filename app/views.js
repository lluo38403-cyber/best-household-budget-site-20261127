// Hearth & Ledger — the pages. Each view is a function of the household
// state that returns HTML; main.js wires the buttons after it is drawn.
import { CATEGORIES, BUDGET_MONTH, MONTHLY_HISTORY, money, monthIncome, monthSpent, spentByCategory, categoryName, categoryColor } from "./data.js";
import { donut, trendBars, goalBar } from "./charts.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function txRow(t) {
  const amount = t.kind === "income"
    ? `<span class="pos">+${money(t.amount)}</span>`
    : `<span class="neg">&minus;${money(t.amount)}</span>`;
  const cat = t.kind === "income"
    ? `<span class="cat">${esc(t.category)}</span>`
    : `<span class="cat">${esc(categoryName(t.category))}</span>`;
  return `<tr><td>${esc(t.date)}</td><td>${esc(t.note)}</td><td>${cat}</td><td class="num">${amount}</td><td><button class="btn danger" data-action="delete-tx" data-id="${esc(t.id)}">Delete</button></td></tr>`;
}

function txTable(transactions, limit) {
  const rows = [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
  const shown = limit ? rows.slice(0, limit) : rows;
  if (shown.length === 0) return `<p>No transactions match. Add one below, or clear the filter.</p>`;
  return `<table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>${shown.map(txRow).join("")}</tbody></table>`;
}

export function dashboardView(state) {
  const income = monthIncome(state);
  const spent = monthSpent(state);
  const left = income - spent;
  const byCat = spentByCategory(state);
  const slices = CATEGORIES.map((c) => ({ label: c.name, value: byCat[c.id], color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const totalBudget = CATEGORIES.reduce((s, c) => s + (state.budgets[c.id] ?? c.budget), 0);
  const over = CATEGORIES
    .map((c) => ({ ...c, spent: byCat[c.id], budget: state.budgets[c.id] ?? c.budget }))
    .filter((c) => c.spent > c.budget * 0.85)
    .sort((a, b) => b.spent / b.budget - a.spent / a.budget)
    .slice(0, 3);
  const daily = spent / 26; // book covers Nov 1–26
  return `
  <div class="page-head">
    <h1>November, at a glance</h1>
    <p>The Rivera household book for ${BUDGET_MONTH}. Income, spending and what is left — before Thanksgiving week is even over.</p>
  </div>
  <div class="grid three">
    <section class="card kpi good"><div class="label">Money in</div><div class="value">${money(income)}</div><div class="note">Two paychecks plus Diego's weekend repair job.</div></section>
    <section class="card kpi warn"><div class="label">Money out</div><div class="value">${money(spent)}</div><div class="note">Across ${state.transactions.filter((t) => t.kind === "expense").length} purchases, ${money(daily)} a day on average.</div></section>
    <section class="card kpi good"><div class="label">Left over</div><div class="value">${money(left)}</div><div class="note">Of a ${money(totalBudget)} monthly plan — ${Math.round((left / income) * 100)}% of income kept.</div></section>
  </div>
  <div class="grid two" style="margin-top:1rem">
    <section class="card">
      <h2>Where the money went</h2>
      <p class="sub">Spending by category, November 1–26.</p>
      <div class="donut-wrap">${donut(slices)}
        <ul class="legend">${slices.map((s) => `<li><span class="swatch" style="background:${s.color}"></span>${esc(s.label)}<span class="amt">${money(s.value)}</span></li>`).join("")}</ul>
      </div>
    </section>
    <section class="card">
      <h2>Watch these</h2>
      <p class="sub">Categories already past 85% of their monthly budget.</p>
      ${over.length === 0 ? "<p>Nothing is close to its limit. A quiet month.</p>" : over.map((c) => `
        <div class="bar-row">
          <div class="bar-head"><span>${esc(c.name)}</span><b>${money(c.spent)} of ${money(c.budget)}</b></div>
          <div class="bar-track"><div class="bar-fill ${c.spent > c.budget ? "over" : "near"}" style="width:${Math.min(100, Math.round((c.spent / c.budget) * 100))}%"></div></div>
          <div class="bar-note">${c.spent > c.budget ? "Over budget — move money from another pot or hold off." : `${money(c.budget - c.spent)} left for the last days of the month.`}</div>
        </div>`).join("")}
      <p style="margin-top:0.6rem"><a href="#/budget">See the full budget &rarr;</a></p>
    </section>
  </div>
  <section class="card" style="margin-top:1rem">
    <h2>Latest spending</h2>
    <p class="sub">The six most recent entries in the book.</p>
    ${txTable(state.transactions, 6)}
    <p style="margin-top:0.7rem"><a href="#/transactions">All transactions &rarr;</a></p>
  </section>
  <div class="tip" style="margin-top:1rem"><b>Household tip:</b> Thanksgiving week is the year's priciest grocery week. The feast shop came to ${money(96.80)} — under the $110 the family set aside for it.</div>`;
}

export function transactionsView(state, filter) {
  const cats = filter.category || "all";
  const kind = filter.kind || "all";
  let list = state.transactions;
  if (cats !== "all") list = list.filter((t) => t.category === cats);
  if (kind !== "all") list = list.filter((t) => t.kind === kind);
  const shownSpent = list.filter((t) => t.kind === "expense").reduce((s, t) => s + t.amount, 0);
  const shownIncome = list.filter((t) => t.kind === "income").reduce((s, t) => s + t.amount, 0);
  return `
  <div class="page-head">
    <h1>Transactions</h1>
    <p>Every dollar in and out, in the order it happened. Add a new one at the bottom — it updates the dashboard, the budget and the reports at once.</p>
  </div>
  <div class="toolbar">
    <div class="field"><label for="f-cat">Category</label>
      <select id="f-cat" data-filter="category"><option value="all">All categories</option>
      ${CATEGORIES.map((c) => `<option value="${c.id}" ${cats === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}
      ${["Paycheck", "Side work", "Refund", "Other income"].map((c) => `<option value="${c}" ${cats === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></div>
    <div class="field"><label for="f-kind">Type</label>
      <select id="f-kind" data-filter="kind"><option value="all" ${kind === "all" ? "selected" : ""}>Income &amp; spending</option><option value="expense" ${kind === "expense" ? "selected" : ""}>Spending only</option><option value="income" ${kind === "income" ? "selected" : ""}>Income only</option></select></div>
    <div class="field"><span class="kpi"><span class="label">Showing</span><br><b>${list.length} entries &middot; ${money(shownIncome)} in &middot; ${money(shownSpent)} out</b></span></div>
  </div>
  <section class="card">${txTable(list, 0)}</section>
  <section class="card" style="margin-top:1rem">
    <h2>Add a transaction</h2>
    <p class="sub">It is saved in this browser, and the totals update everywhere.</p>
    <form class="add-form" id="add-tx-form">
      <div class="row">
        <div><label for="tx-date">Date</label><input type="date" id="tx-date" value="2026-11-27" required></div>
        <div><label for="tx-kind">Type</label><select id="tx-kind"><option value="expense">Spending</option><option value="income">Income</option></select></div>
      </div>
      <div class="row">
        <div><label for="tx-note">What was it?</label><input type="text" id="tx-note" placeholder="e.g. Weekly shop — Green Market" maxlength="80" required></div>
        <div><label for="tx-amount">Amount ($)</label><input type="number" id="tx-amount" min="0.01" step="0.01" placeholder="0.00" required></div>
      </div>
      <div><label for="tx-cat">Category</label><select id="tx-cat">
        ${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}
        ${["Paycheck", "Side work", "Refund", "Other income"].map((c) => `<option value="${c}">${esc(c)}</option>`).join("")}
      </select></div>
      <div><button class="btn" type="submit">Add to the book</button> <span class="form-msg" id="tx-msg" role="status"></span></div>
    </form>
  </section>`;
}

export function budgetView(state) {
  const byCat = spentByCategory(state);
  const totalBudget = CATEGORIES.reduce((s, c) => s + (state.budgets[c.id] ?? c.budget), 0);
  const totalSpent = monthSpent(state);
  return `
  <div class="page-head">
    <h1>The monthly budget</h1>
    <p>One envelope per category for ${BUDGET_MONTH}. Change any monthly amount and the plan updates — the bars show what is spent against it.</p>
  </div>
  <div class="grid three" style="margin-bottom:1rem">
    <section class="card kpi"><div class="label">Planned</div><div class="value">${money(totalBudget)}</div><div class="note">Across ${CATEGORIES.length} envelopes.</div></section>
    <section class="card kpi warn"><div class="label">Spent so far</div><div class="value">${money(totalSpent)}</div><div class="note">${Math.round((totalSpent / totalBudget) * 100)}% of the plan, with 4 days left.</div></section>
    <section class="card kpi good"><div class="label">Still in the envelopes</div><div class="value">${money(Math.max(0, totalBudget - totalSpent))}</div><div class="note">${totalSpent > totalBudget ? "The plan is over — see which envelope broke it below." : "On track, if the last days stay calm."}</div></section>
  </div>
  <section class="card">
    <h2>Envelopes</h2>
    <p class="sub">Spent against plan, category by category.</p>
    ${CATEGORIES.map((c) => {
      const spent = byCat[c.id];
      const budget = state.budgets[c.id] ?? c.budget;
      const pct = Math.round((spent / budget) * 100);
      const left = budget - spent;
      return `<div class="bar-row">
        <div class="bar-head"><span><span class="swatch" style="display:inline-block;width:0.75rem;height:0.75rem;border-radius:3px;background:${c.color}"></span> ${esc(c.name)}</span><b>${money(spent)} of ${money(budget)} &middot; ${pct}%</b></div>
        <div class="bar-track"><div class="bar-fill ${spent > budget ? "over" : pct >= 85 ? "near" : ""}" style="width:${Math.min(100, pct)}%"></div></div>
        <div class="bar-note">${left >= 0 ? `${money(left)} left in this envelope.` : `${money(-left)} over — take it from an envelope with room.`}
        <label style="display:inline;font-weight:400">Monthly plan: $ <input type="number" data-budget-for="${c.id}" value="${budget}" min="0" step="5" style="width:6.5rem;display:inline-block;padding:0.2rem 0.4rem"> <button class="btn ghost" data-action="save-budget" data-id="${c.id}" style="padding:0.25rem 0.8rem">Update</button></label></div>
      </div>`;
    }).join("")}
    <p class="form-msg" id="budget-msg" role="status"></p>
  </section>`;
}

export function goalsView(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <div class="page-head">
    <h1>Savings goals</h1>
    <p>What the family is setting aside, and how close each pot is. Add money to a goal when the month leaves something over.</p>
  </div>
  <div class="grid three" style="margin-bottom:1rem">
    <section class="card kpi good"><div class="label">Saved in all pots</div><div class="value">${money(totalSaved)}</div><div class="note">${Math.round((totalSaved / totalTarget) * 100)}% of everything the family is saving for.</div></section>
    <section class="card kpi"><div class="label">Still to save</div><div class="value">${money(totalTarget - totalSaved)}</div><div class="note">Across ${state.goals.length} goals.</div></section>
    <section class="card kpi"><div class="label">Closest to done</div><div class="value">${esc(state.goals.slice().sort((a, b) => b.saved / b.target - a.saved / a.target)[0].name)}</div><div class="note">${Math.round((state.goals.slice().sort((a, b) => b.saved / b.target - a.saved / a.target)[0].saved / state.goals.slice().sort((a, b) => b.saved / b.target - a.saved / a.target)[0].target) * 100)}% funded.</div></section>
  </div>
  <div class="grid two">
    ${state.goals.map((g) => `
    <section class="card goal">
      <div class="goal-head"><h2>${esc(g.name)}</h2><b>${money(g.saved)} / ${money(g.target)}</b></div>
      ${goalBar(g.saved, g.target)}
      <p style="margin-top:0.5rem">${esc(g.note)}</p>
      <p style="margin:0">${money(g.target - g.saved)} to go — at ${money(120)} a month, about ${Math.max(1, Math.ceil((g.target - g.saved) / 120))} month${Math.ceil((g.target - g.saved) / 120) === 1 ? "" : "s"}.</p>
    </section>`).join("")}
  </div>
  <section class="card" style="margin-top:1rem">
    <h2>Add to a goal</h2>
    <p class="sub">Move money from this month's leftovers into a pot.</p>
    <form class="add-form" id="add-goal-form">
      <div class="row">
        <div><label for="goal-id">Goal</label><select id="goal-id">${state.goals.map((g) => `<option value="${g.id}">${esc(g.name)}</option>`).join("")}</select></div>
        <div><label for="goal-amount">Amount ($)</label><input type="number" id="goal-amount" min="1" step="1" placeholder="50" required></div>
      </div>
      <div><button class="btn" type="submit">Add savings</button> <span class="form-msg" id="goal-msg" role="status"></span></div>
    </form>
  </section>`;
}

export function reportsView(state) {
  const byCat = spentByCategory(state);
  const ranked = CATEGORIES.map((c) => ({ ...c, spent: byCat[c.id] }))
    .sort((a, b) => b.spent - a.spent);
  const biggest = [...state.transactions].filter((t) => t.kind === "expense").sort((a, b) => b.amount - a.amount)[0];
  const income = monthIncome(state);
  const spent = monthSpent(state);
  const avgDay = spent / 26;
  const groceryShare = Math.round((byCat.groceries / spent) * 100);
  return `
  <div class="page-head">
    <h1>Reports</h1>
    <p>Six months of the household book, and what November is teaching the family.</p>
  </div>
  <section class="card">
    <h2>Income vs spending — June to November</h2>
    <p class="sub">November's bar uses the book so far (to the 26th); income is already complete for the month.</p>
    ${trendBars(MONTHLY_HISTORY)}
  </section>
  <div class="grid two" style="margin-top:1rem">
    <section class="card">
      <h2>Biggest categories</h2>
      <p class="sub">November spending, largest first.</p>
      <table><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th></tr></thead><tbody>
      ${ranked.map((c) => `<tr><td><span class="swatch" style="display:inline-block;width:0.75rem;height:0.75rem;border-radius:3px;background:${c.color}"></span> ${esc(c.name)}</td><td class="num">${money(c.spent)}</td><td class="num">${Math.round((c.spent / spent) * 100)}%</td></tr>`).join("")}
      </tbody></table>
    </section>
    <section class="card">
      <h2>What November says</h2>
      <p><b>Biggest single purchase:</b> ${esc(biggest.note)} — ${money(biggest.amount)} on ${esc(biggest.date)}. Rent aside, the priciest day was the Thanksgiving feast shop.</p>
      <p><b>Daily pace:</b> ${money(avgDay)} a day. At this pace the month ends near ${money(avgDay * 30)} of spending, against ${money(income)} of income.</p>
      <p><b>Groceries are ${groceryShare}% of spending</b> (rent aside, they are the biggest envelope). Five weekly shops plus the feast shop — the family shops once a week and sticks to a list.</p>
      <p><b>Savings rate:</b> ${Math.round(((income - spent) / income) * 100)}% of income kept this month — well above the 20% the family aims for.</p>
      <div class="tip"><b>Worth trying:</b> move ${money(200)} of November's leftover into the emergency cushion the day the second paycheck lands, before it can drift into dining out.</div>
    </section>
  </div>`;
}
