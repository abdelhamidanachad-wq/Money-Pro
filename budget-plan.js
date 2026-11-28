window.MONEY_PRO_PLAN = {
 updatedAt:"2026-11-28", currency:"MAD",
 period:{start:"2026-11-28",end:"2026-12-27"},
 openingBalances:{cash:1120,bank:7000,total:8120},
 receivables:[{date:"2026-11-27",person:"Ayman",amount:500,status:"outstanding",note:"Loan to Ayman; not income or expense until repaid"}],
 dailyTargets:{weekday:115,weekend:25},
 nov27Actuals:[
  {date:"2026-11-27",type:"Income",category:"Salary",amount:9000,account:"Bank",note:"Salary received"},
  {date:"2026-11-27",type:"Transfer",category:"Cash withdrawal",amount:2000,from:"Bank",to:"Cash",note:"Cash withdrawal; not an expense"},
  {date:"2026-11-27",type:"Receivable",category:"Loan to Ayman",amount:500,account:"Cash",note:"Outstanding receivable"},
  {date:"2026-11-27",type:"Expense",category:"Cafe",amount:50,account:"Cash",note:"Café debt settled"},
  {date:"2026-11-27",type:"Expense",category:"Groceries",amount:80,account:"Cash",note:"Moul hanout debt settled"},
  {date:"2026-11-27",type:"Unitemized",category:"Groceries",amount:null,account:"Cash",note:"Vegetables, soda and pastries; amount not specified"}
 ],
 plannedExpenses:[
  {date:"2026-11-28",category:"Groceries",amount:700,status:"planned"},
  {date:"2026-11-29",category:"Heating appliance",amount:200,status:"planned"},
  {date:"2026-11-30",category:"Debt repayment",amount:300,status:"planned"},
  {date:"2026-12-04",category:"Rent",amount:1600,status:"planned"},
  {date:"2026-12-04",category:"Appliance credit",amount:1250,status:"planned"},
  {date:"2026-12-05",category:"Pants (2)",amount:300,status:"planned"},
  {date:"2026-12-05",category:"Shoes",amount:250,status:"planned"},
  {date:"2026-12-12",category:"Fauteuil",amount:1500,status:"planned",note:"Provisional date"}
 ],
 notes:[
  "Cash balance 1,120 MAD is user-confirmed.",
  "Bank balance 7,000 MAD is derived, assuming no bank movements beyond 9,000 salary and 2,000 withdrawal.",
  "The earlier expected repayment from Ayman is superseded by the new 500 MAD loan outstanding.",
  "Historical archive is kept separately; source file contains records through 2026-07-26 only."
 ]
};