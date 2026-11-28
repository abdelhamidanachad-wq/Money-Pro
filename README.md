# Money Pro

Personal finance tracker for MAD (Moroccan dirham), built as a mobile-first static web app.

## Current app
- Cash and Bank account overview with total available balance.
- Actual transaction ledger with category, account, date, and description.
- Income, expense, transfer, and receivable repayment types.
- Daily budget calendar for 28 November–27 December 2026.
- Weekday cap 115 MAD; weekend cap 25 MAD.
- Planned expense register kept separate from actual transactions.
- Spending by category, recent transactions, and projected weekly cashflow.
- JSON export/import backup.
- Historical archive is separate from current balances.

## Corrected reconciliation — 27 November 2026
- Salary received: 9,000 MAD.
- Cash withdrawal: 2,000 MAD (bank-to-cash transfer, not expense).
- Loan to Ayman: 500 MAD (receivable, still outstanding).
- Café debt settled: 50 MAD.
- Moul hanout debt settled: 80 MAD.
- Small purchases (vegetables, soda, pastries): amount not itemized.
- User-confirmed cash balance: 1,120 MAD.
- Derived bank balance: 7,000 MAD, assuming no other bank movements after salary and withdrawal.
- Combined available cash and bank: 8,120 MAD.
- Ayman receivable: 500 MAD, separate from available money.

## December plan
The plan covers 28 November–27 December 2026. Salary on 28 December is outside this planning period. Budget assumptions and planned one-off expenses are in budget-plan.js. Planned expenses are not automatically marked as paid. The earlier expected 500 MAD repayment from Ayman is superseded by the current outstanding loan; no repayment date is confirmed.

## Historical data
budget-history.js contains 431 imported records dated 1 January–26 July 2026. August–November source records were not present in the supplied archive and are not fabricated. Historical records are displayed separately and are not included in current account balances.

## Deploy
Open index.html in a modern browser, or connect the repository to Vercel as a static site using the repository root and no build command.

## Data storage and limitations
New transactions are saved in browser localStorage on this browser/device. This version has no cross-device sync or server-side persistence. Different devices do not share entries. Export backups regularly. Confirm the derived 7,000 MAD bank balance against the actual bank balance before relying on it.
