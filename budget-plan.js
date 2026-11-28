window.MONEY_PRO_PLAN = {
 updatedAt:"2026-11-28",
 currency:"MAD",
 period:{start:"2026-11-28",end:"2026-12-27"},
 openingBalances:{cash:1120,bank:7000,total:8120},
 receivables:[{date:"2026-11-27",person:"Ayman",amount:500,status:"outstanding",note:"New loan to Ayman; not income or expense until repaid"}],
 dailyTargets:{weekday:115,weekend:25},
 nov27Actuals:[
  {date:"2026-11-27",type:"Income",category:"Salary",amount:9000,account:"Bank",note:"Salary received"},
  {date:"2026-11-27",type:"Transfer",category:"Cash withdrawal",amount:2000,from:"Bank",to:"Cash",note:"Withdrawal; not an expense"},
  {date:"2026-11-27",type:"Receivable",category:"Loan to Ayman",amount:500,account:"Cash",note:"Outstanding loan"},
  {date:"2026-11-27",type:"Expense",category:"Cafe",amount:50,account:"Cash",note:"Café debt settled"},
  {date:"2026-11-27",type:"Expense",category:"Groceries",amount:80,account:"Cash",note:"Moul hanout debt settled"},
  {date:"2026-11-27",type:"Unitemized",category:"Groceries",amount:null,account:"Cash",note:"Small purchases: vegetables, soda, pastries; amount not specified"}
 ],
 plannedExpenses:[
  {date:"2026-11-28",category:"Groceries",amount:700,status:"planned",note:"Monthly groceries; verify not already purchased"},
  {date:"2026-11-29",category:"Heating appliance",amount:200,status:"planned"},
  {date:"2026-11-30",category:"Debt repayment",amount:300,status:"planned"},
  {date:"2026-12-04",category:"Rent",amount:1600,status:"planned"},
  {date:"2026-12-04",category:"Appliance credit",amount:1250,status:"planned"},
  {date:"2026-12-05",category:"Pants",amount:300,status:"planned"},
  {date:"2026-12-05",category:"Shoes",amount:250,status:"planned"},
  {date:"2026-12-12",category:"Fauteuil",amount:1500,status:"planned",note:"Provisional date"}
 ],
 notes:[
  "Bank balance 7,000 is derived from salary minus 2,000 withdrawal, assuming no other bank movements.",
  "Cash 1,120 is user-confirmed.",
  "The earlier expected 500 MAD from Ayman is superseded: this 500 MAD is the new loan outstanding, with no repayment date confirmed.",
  "Historical archive remains in budget-history.js: 431 records from 2026-01-01 through 2026-07-26; August-November source records were not present."
 ]
};