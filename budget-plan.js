window.MONEY_PRO_PLAN = {
  updatedAt: "2026-11-28T13:30:00+01:00",
  currency: "MAD",
  period: { start: "2026-11-28", end: "2026-12-27", salaryDate: "2026-12-28" },
  openingBalances: { cash: 1120, bank: 6830, total: 7950 },
  receivables: [{ date: "2026-11-30", person: "Ayman", amount: 500, status: "expected", note: "Loaned to colleague; repayment expected Monday" }],
  liabilities: [{ date: "2026-11-30", category: "Debt repayment", amount: 300, status: "planned" }],
  dailyTargets: { weekday: 115, weekend: 25 },
  plannedExpenses: [
    { date: "2026-11-29", category: "Heating appliance", amount: 200, status: "planned" },
    { date: "2026-12-04", category: "Rent", amount: 1600, status: "planned" },
    { date: "2026-12-04", category: "Appliance credit", amount: 1250, status: "planned" },
    { date: "2026-12-05", category: "Pants", amount: 300, status: "planned" },
    { date: "2026-12-05", category: "Shoes", amount: 250, status: "planned" },
    { date: "2026-12-12", category: "Fauteuil", amount: 1500, status: "planned", note: "Provisional purchase date" }
  ],
  historicalArchive: { file: "budget-history.js", availableFrom: "2026-01-01", availableThrough: "2026-07-26", transactionCount: 431, missingMonths: ["2026-08", "2026-09", "2026-10", "2026-11"] }
};