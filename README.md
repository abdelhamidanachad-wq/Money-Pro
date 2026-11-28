# Money Pro

Personal finance tracker for MAD (Moroccan dirham).

## Current implementation
- Browser-local transaction ledger for manually entered transactions.
- Summary of recorded income, expenses, and net cash flow.
- Separate view for the imported archived transaction history.
- Exportable JSON backup.
- Budget plan for 28 November–27 December 2026, based on actual balances reported on 28 November at 13:30.

## Historical data
`budget-history.js` contains 431 imported records dated 1 January–26 July 2026. August–November 2026 records were not present in the supplied archive and are not fabricated. `budget-plan.js` stores the current December plan separately from actual transactions. Planned expenses and expected receivables are not treated as paid/received transactions.

## Run
Open `index.html` in a modern browser, or deploy the repository as a static site on Vercel with the project root and no build command.

## Data storage
New transactions are stored in browser localStorage on that browser/device. This version does not yet provide cross-device sync or server-side persistence. Export backups regularly before clearing browser data.

## Note
This repository contains the working static implementation and source archive, not a financial ledger backed by a database. Reconcile historical entries against actual records before treating totals as audited balances.
