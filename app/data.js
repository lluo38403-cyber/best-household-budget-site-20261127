// Hearth & Ledger — the household book itself.
// All figures are the Rivera family's November 2026 book, kept in the
// browser's local storage so the numbers survive a reload and never leave
// the device. Money is in US dollars.

export const CATEGORIES = [
  { id: "housing", name: "Housing", color: "#2e5d43", budget: 1850 },
  { id: "groceries", name: "Groceries", color: "#c25e3a", budget: 720 },
  { id: "transport", name: "Transport", color: "#3d6b8e", budget: 340 },
  { id: "utilities", name: "Utilities", color: "#d9a441", budget: 290 },
  { id: "dining", name: "Dining out", color: "#8a5a9e", budget: 240 },
  { id: "kids", name: "Kids & school", color: "#5b8c7a", budget: 310 },
  { id: "health", name: "Health", color: "#a83c2a", budget: 180 },
  { id: "fun", name: "Fun & gifts", color: "#c98a2e", budget: 150 },
  { id: "other", name: "Everything else", color: "#8a8a7a", budget: 120 },
];

export const INCOME_CATEGORIES = ["Paycheck", "Side work", "Refund", "Other income"];

export const SEED_TRANSACTIONS = [
  { id: "t01", date: "2026-11-01", kind: "income", category: "Paycheck", note: "Marta — salary, first half", amount: 2850 },
  { id: "t02", date: "2026-11-01", kind: "expense", category: "housing", note: "Rent — Maple Street apartment", amount: 1750 },
  { id: "t03", date: "2026-11-02", kind: "expense", category: "groceries", note: "Weekly shop — Green Market", amount: 148.20 },
  { id: "t04", date: "2026-11-03", kind: "expense", category: "transport", note: "Monthly transit passes x2", amount: 112 },
  { id: "t05", date: "2026-11-04", kind: "expense", category: "utilities", note: "Electric bill — October", amount: 96.40 },
  { id: "t06", date: "2026-11-05", kind: "expense", category: "kids", note: "School lunch money — Leo & Ana", amount: 60 },
  { id: "t07", date: "2026-11-06", kind: "expense", category: "dining", note: "Friday pizza night", amount: 34.50 },
  { id: "t08", date: "2026-11-07", kind: "expense", category: "groceries", note: "Farmers market — vegetables, eggs", amount: 42.75 },
  { id: "t09", date: "2026-11-08", kind: "expense", category: "fun", note: "Cinema — family matinee", amount: 38 },
  { id: "t10", date: "2026-11-09", kind: "expense", category: "health", note: "Pharmacy — Ana's prescription", amount: 24.90 },
  { id: "t11", date: "2026-11-10", kind: "expense", category: "groceries", note: "Weekly shop — Green Market", amount: 163.80 },
  { id: "t12", date: "2026-11-11", kind: "expense", category: "transport", note: "Fuel — the old Civic", amount: 41.20 },
  { id: "t13", date: "2026-11-12", kind: "expense", category: "utilities", note: "Internet + phone", amount: 118 },
  { id: "t14", date: "2026-11-13", kind: "expense", category: "kids", note: "Leo's football boots", amount: 54.99 },
  { id: "t15", date: "2026-11-14", kind: "expense", category: "dining", note: "Birthday lunch for Grandma Rosa", amount: 72.40 },
  { id: "t16", date: "2026-11-15", kind: "income", category: "Paycheck", note: "Diego — salary, first half", amount: 2620 },
  { id: "t17", date: "2026-11-15", kind: "expense", category: "housing", note: "Renters insurance — monthly", amount: 28 },
  { id: "t18", date: "2026-11-16", kind: "expense", category: "groceries", note: "Weekly shop — Green Market", amount: 139.55 },
  { id: "t19", date: "2026-11-17", kind: "expense", category: "health", note: "Dentist check-up — Marta", amount: 85 },
  { id: "t20", date: "2026-11-18", kind: "expense", category: "other", note: "Broken kettle — replacement", amount: 32.99 },
  { id: "t21", date: "2026-11-19", kind: "expense", category: "transport", note: "Fuel — the old Civic", amount: 38.60 },
  { id: "t22", date: "2026-11-20", kind: "expense", category: "dining", note: "Takeaway Thai — late work night", amount: 41.75 },
  { id: "t23", date: "2026-11-21", kind: "income", category: "Side work", note: "Diego — weekend furniture repair", amount: 180 },
  { id: "t24", date: "2026-11-22", kind: "expense", category: "kids", note: "Ana's school trip — science museum", amount: 22 },
  { id: "t25", date: "2026-11-23", kind: "expense", category: "groceries", note: "Weekly shop — Green Market", amount: 151.30 },
  { id: "t26", date: "2026-11-24", kind: "expense", category: "fun", note: "Thanksgiving decorations & cards", amount: 27.40 },
  { id: "t27", date: "2026-11-25", kind: "expense", category: "groceries", note: "Thanksgiving feast shop", amount: 96.80 },
  { id: "t28", date: "2026-11-26", kind: "expense", category: "other", note: "Gift — nephew's birthday", amount: 45 },
];

export const SEED_GOALS = [
  { id: "g1", name: "Emergency cushion", target: 6000, saved: 4350, note: "Three months of rent, for the month nobody plans for." },
  { id: "g2", name: "Summer road trip", target: 1800, saved: 940, note: "Two weeks driving the coast — gas, motels, ice cream." },
  { id: "g3", name: "Leo's new bike", target: 320, saved: 285, note: "He outgrew the old one in one summer. Almost there." },
  { id: "g4", name: "Christmas fund", target: 500, saved: 410, note: "Gifts for the whole family, bought early, no credit card." },
];

// Past months, for the trend chart (income vs spending).
export const MONTHLY_HISTORY = [
  { month: "Jun 2026", income: 5480, spent: 4210 },
  { month: "Jul 2026", income: 5520, spent: 4480 },
  { month: "Aug 2026", income: 5610, spent: 4725 },
  { month: "Sep 2026", income: 5490, spent: 4390 },
  { month: "Oct 2026", income: 5660, spent: 4355 },
  { month: "Nov 2026", income: 5650, spent: 3466 },
];

export const BUDGET_MONTH = "November 2026";

const STORE_KEY = "hearth-ledger-v1";

function seedState() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.goals)) return seedState();
    return parsed;
  } catch {
    return seedState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or full storage: the book still works for this visit.
  }
}

export function resetState() {
  try {
    localStorage.removeItem(STORE_KEY);
  } catch {
    // Nothing to clear.
  }
  return seedState();
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function monthIncome(state) {
  return state.transactions.filter((t) => t.kind === "income").reduce((s, t) => s + t.amount, 0);
}

export function monthSpent(state) {
  return state.transactions.filter((t) => t.kind === "expense").reduce((s, t) => s + t.amount, 0);
}

export function spentByCategory(state) {
  const totals = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of state.transactions) {
    if (t.kind === "expense" && totals[t.category] !== undefined) totals[t.category] += t.amount;
  }
  return totals;
}

export function categoryName(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.name : id;
}

export function categoryColor(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.color : "#8a8a7a";
}
